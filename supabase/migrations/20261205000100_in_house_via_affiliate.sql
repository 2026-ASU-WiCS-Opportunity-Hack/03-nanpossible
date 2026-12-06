-- #179, WIAL's answer to Q6 (Option A, 5 Dec 2026): in-house programs are
-- arranged through the local WIAL Affiliate, or through WIAL Global where
-- there is none.
--
-- Appends that one sentence to the "In-house programs" section of the global
-- certification and for-organizations pages. Nothing else on either row is
-- touched, so page-editor edits survive. Safe to run twice; a no-op on a row
-- that has no such section or already carries the sentence.
update public.content_pages
set
    body_richtext = jsonb_set(
        body_richtext,
        '{sections}',
        (
            select jsonb_agg(
                case
                    when section ->> 'type' = 'prose'
                     and section ->> 'title' = 'In-house programs'
                     and not (
                         coalesce(section -> 'paragraphs', '[]'::jsonb)
                         @> jsonb_build_array('In-house programs are arranged through your local WIAL Affiliate, or through WIAL Global where there is no Affiliate.')
                     )
                    then jsonb_set(
                        section,
                        '{paragraphs}',
                        coalesce(section -> 'paragraphs', '[]'::jsonb)
                        || jsonb_build_array('In-house programs are arranged through your local WIAL Affiliate, or through WIAL Global where there is no Affiliate.')
                    )
                    else section
                end
                order by position
            )
            from jsonb_array_elements(body_richtext -> 'sections') with ordinality as t(section, position)
        )
    ),
    updated_at = now()
where slug in ('certification', 'for-organizations')
  and chapter_id is null
  and exists (
      select 1
      from jsonb_array_elements(body_richtext -> 'sections') as section
      where section ->> 'type' = 'prose'
        and section ->> 'title' = 'In-house programs'
        and not (
            coalesce(section -> 'paragraphs', '[]'::jsonb)
            @> jsonb_build_array('In-house programs are arranged through your local WIAL Affiliate, or through WIAL Global where there is no Affiliate.')
        )
  );
