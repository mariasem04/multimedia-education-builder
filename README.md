# Multimedia Education Builder

No-code web application for creating multimedia educational publications.

## Product structure
A course contains multiple lessons (topics). Each lesson contains multiple modules (subtopics). Every module can include theory, practice, audio/pronunciation, video, images and interactive tasks. A lesson assessment becomes available after all its modules are completed. The course final assessment unlocks after all lesson assessments are passed.

## Current prototype
- Course outline with lessons and nested modules
- Editable module theory and practice tasks
- Required-practice toggle per module
- Configurable lesson passing score
- Add lessons, modules and practice tasks
- Preview modal and local browser saving
- Responsive editor layout

## Run locally
```bash
npm install
npm run dev
```

This is the first frontend prototype. Authentication, API, database persistence, media storage, assessment engine, exports and publishing are planned for subsequent iterations.
