-- #179, WIAL's answer to Q4 (Option A, 5 Dec 2026): a WIAL Mentor Coach also
-- supports MALC candidates (MALC requires 20 hours with a Mentor Coach), and
-- how to qualify is answered by WIAL on request rather than published.
--
-- Rewrites only the "Professional qualifications" section of the global
-- certification page: the Mentor Coach bullet and one added paragraph. Every
-- other section, and any edit made in the page editor, is left alone. Safe to
-- run twice; a no-op when the section or the old bullet is not there.
update public.content_pages
set
    body_richtext = jsonb_set(
        body_richtext,
        '{sections}',
        (
            select jsonb_agg(
                case
                    when section ->> 'type' = 'prose'
                     and section ->> 'title' = 'Professional qualifications'
                    then section
                        || jsonb_build_object(
                            'paragraphs',
                            case
                                when coalesce(section -> 'paragraphs', '[]'::jsonb)
                                     @> jsonb_build_array('Contact WIAL to learn how to qualify as a WIAL Mentor Coach or WIAL Certified Trainer.')
                                then section -> 'paragraphs'
                                else coalesce(section -> 'paragraphs', '[]'::jsonb)
                                     || jsonb_build_array('Contact WIAL to learn how to qualify as a WIAL Mentor Coach or WIAL Certified Trainer.')
                            end,
                            'bullets',
                            (
                                select coalesce(
                                    jsonb_agg(
                                        case
                                            when bullet #>> '{}' = 'WIAL Mentor Coach: recognizes professionals qualified to mentor and support coaches throughout the CALC and PALC certification pathways.'
                                            then to_jsonb('WIAL Mentor Coach: recognizes professionals qualified to mentor and support coaches throughout the CALC, PALC and MALC certification pathways.'::text)
                                            else bullet
                                        end
                                        order by bullet_position
                                    ),
                                    '[]'::jsonb
                                )
                                from jsonb_array_elements(coalesce(section -> 'bullets', '[]'::jsonb))
                                     with ordinality as b(bullet, bullet_position)
                            )
                        )
                    else section
                end
                order by position
            )
            from jsonb_array_elements(body_richtext -> 'sections') with ordinality as t(section, position)
        )
    ),
    updated_at = now()
where slug = 'certification'
  and chapter_id is null
  and exists (
      select 1
      from jsonb_array_elements(body_richtext -> 'sections') as section
      where section ->> 'type' = 'prose'
        and section ->> 'title' = 'Professional qualifications'
  );
