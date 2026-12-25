# HOPE

HOPE is a responsive front-end web application prototype for connecting people, discovering opportunities, and exploring ideas with an integrated AI assistant experience.

## Features

- User sign-in and account creation interface
- Responsive HOPE home dashboard
- Community post and opportunity sections
- Demo AI assistant with suggested prompts and chat interactions
- Advanced profile management
- Profile photo and cover image uploads
- Editable profile details, skills, and social links
- Media tabs, achievements, career menu, and creator dashboard
- Profile sharing and QR code generation
- Local browser storage for profile data
- Mobile-friendly bottom navigation

## Pages

| Page | Description |
|---|---|
| `index.html` | Sign-in page |
| `signup.html` | Account creation page |
| `home.html` | Main dashboard and community page |
| `ai.html` | HOPE AI assistant demo |
| `profile.html` | Editable user profile |

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome
- Google Fonts
- Browser APIs and `localStorage`

## Getting Started

No build process or external package manager is required.

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/umii420/HoPe.git
cd HoPe
```

2. Open `index.html` directly in a browser, or start a local static server:

```bash
python3 -m http.server 8000
```

3. Visit `http://localhost:8000`.

## Current Demo Status

This repository is a front-end prototype. Authentication, Google sign-in, AI responses, job listings, posts, and many profile sections are currently demonstrations and will require backend services for full functionality.

Profile information and uploaded images are stored in browser `localStorage`, with image uploads limited to 3 MB.

## Future Improvements

- Firebase or other authentication integration
- Real AI assistant API integration
- User accounts and database storage
- Job search and application system
- Community posts, comments, likes, and sharing
- Chat history and persistent conversations
- Privacy, settings, and support pages
- Production deployment

## Project Structure

```text
HoPe/
├── index.html        # Sign-in page
├── signup.html       # Registration page
├── home.html         # Home dashboard
├── ai.html           # AI assistant demo
├── profile.html      # User profile
├── *.css             # Page styles
├── *.js              # Page interactions
└── hope-unity-icon.png
```

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Open a pull request.

## License

No license has been specified for this project yet.
