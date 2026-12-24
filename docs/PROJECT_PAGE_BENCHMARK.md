# Project Page Benchmark

The **Complaint Management System** is the benchmark for every project in this portfolio. New projects use the same cards, page order, dropdowns, and animations. Only the content changes.

## Where things live

| What                                    | Where                                               |
| --------------------------------------- | --------------------------------------------------- |
| All project content                     | `src/data/projects.ts`                              |
| Content types                           | `src/types/portfolio.ts`                            |
| Project list, project page, and buttons | `src/pages/Projects/Projects.tsx`                   |
| Expandable card                         | `src/pages/Projects/components/ProjectCard.tsx`     |
| Role, focus, stack, and links           | `src/pages/Projects/components/ProjectFacts.tsx`    |
| Numbered dropdowns                      | `src/pages/Projects/components/ProjectOverview.tsx` |
| Graphics carousel                       | `src/pages/Projects/components/ProjectGallery.tsx`  |
| Scroll animation and easing             | `Reveal.tsx` and `motion.ts` in the same folder     |
| Images and videos                       | `public/projects/<project-id>/`                     |

## Project card

1. Icon, title, one-line summary, "Live" badge (only with a `liveUrl`), category, and arrow
2. When open: silent looping preview, category and year, summary, tech tags, and "Open case study"

`ProjectCard.tsx` currently gives every project with media the shield icon. When adding the next project, add an icon choice to the project data so each project has its own.

## Project page order

1. Title, year built, and a summary of one or two sentences
2. Facts block: Role, Focus, Stack tags, and Links, with "View live site" (light, eye icon) and "View code" (GitHub dark `#24292F`, GitHub icon)
3. Video with voice-over
4. Numbered dropdowns, with the first one open
5. Graphics carousel, where each image can be enlarged
6. "Need something like this built?" with the email button
7. Keep exploring links

## Dropdowns, in order

1. Problem and purpose
2. Solution
3. Why it is useful
4. What I built
5. Interfaces
6. Architecture
7. Backend and data
8. Technical challenges
9. Tech stack
10. Outcome

Leave out a dropdown when it does not apply to the project. Do not fill it with invented text.

## Media

Every project has **1 video and 5 graphics**:

- **Video:** about 40 seconds with voice-over, music, and sound effects. It shows the problem, how the system works, each type of user, and the project name at the end.
- **Graphics:** one message each. The Complaint Management System uses a hook, the main action, tracking progress, the dashboard, and a closing summary.

Use the project's own colors and real screens with sample data.

| File                                | Format                                                 |
| ----------------------------------- | ------------------------------------------------------ |
| `demo.mp4`, `demo-poster.jpg`       | 1920×1080 H.264 video with voice-over, 1280×720 poster |
| `preview.mp4`, `preview-poster.jpg` | 640×360, no sound, about 9 seconds, under 300 KB       |
| Graphics                            | 1080×1350 WebP, about 100 KB each, with alt text       |

## Content rules

- Read the project's code first. Features and tech stack must match what the code really does.
- Never invent results, clients, user numbers, or Dwight's role. Ask when something is unknown.
- Describe the system as it was built. Leave out temporary setup that exists only for the portfolio demo, such as local data files.
- Say "districts", not "barangays", for the Complaint Management System.
- Use short, simple sentences.
- Never show passwords or real personal data in text, images, or videos.

## Before calling it done

- Run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
- Check the list and the project page at 320, 390, 768, 1024, 1440, and 1920 px, with no sideways scrolling.
- Open every dropdown, play the video, and test both buttons.
- Check that animations are reduced when the device asks for reduced motion.
