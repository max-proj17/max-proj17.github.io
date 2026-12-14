# Site content

All text for the Projects, Experience and Education pages lives in the JSON files in this folder.
Entries appear on the site **in the same order as in the file**, so put the one you want first at the top.

To make a link inside any bullet, write `[label](https://example.com)`.

## Add a project — `projects.json`

1. Create a folder in `public/projects_img/`, e.g. `public/projects_img/My-Robot/`.
2. Put its images/videos in it. They show **in filename order**, and the **first file is the card's cover**:
   `img1.jpg, img2.png, img3.jpg, ...` (numbers sort naturally, so `img10` comes after `img9`).
   A video (`.mp4` / `.webm`) as the first file autoplays, muted and looping, as the cover — e.g. name it `cover.mp4`.
   Supported: jpg, jpeg, png, gif, webp, avif, svg, mp4, webm. Keep images ≲ 1600px and videos ≲ 1280px wide.
3. Add an entry to `projects.json`:

```json
{
	"title": "My Robot",
	"folder": "My-Robot",
	"description": ["First bullet.", "Second bullet."],
	"github": "https://github.com/you/my-robot",
	"tags": ["C++", "ROS2"]
}
```

`npm run dev` / `npm run build` pick up the folder automatically (restart `npm run dev` after adding or renaming files,
or run `npm run media`). Missing or empty folders print a `[media]` warning.

## Add a job — `experience.json`

Put the image in `public/experience/`, then add:

```json
{
	"title": "Job Title",
	"company": "Company",
	"location": "On-Site",
	"period": "Jan 2025 - Present",
	"type": "Full-time",
	"image": "company.jpg",
	"description": ["What you did.", "What else you did."]
}
```

## Add a school — `education.json`

Put the image in `public/education/`, then add:

```json
{
	"school": "School Name",
	"location": "City, ST, USA",
	"duration": "Sep 2024 - May 2026",
	"degree": "M.S. in Robotics",
	"image": "school.jpg",
	"coursework": ["Course 1", "Course 2"],
	"description": "A paragraph about it."
}
```
