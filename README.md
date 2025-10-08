# Movies App

A React Native application to list and search Movies. Built with Expo for mobile and web platforms. This project uses
TypeScript, React Navigation,
and styled-components.

## Installation

1. Clone the repository:

```bash 
git clone <repository-url>
cd movies
```

2. Install dependencies:

```bash
npm install
```

## Setup .env file

Create .env file and put there key obtained from https://omdbapi.com/apikey.aspx

```dotenv
#.env.local
API_KEY=MY_KEY
API_URL=https://omdbapi.com/
```

## Running the Project

Mobile (iOS & Android)

To run the app on a mobile device or simulator:

### iOS:

```bash
expo run:ios
```

or

```bash
npm run ios
```

Note: On iOS, you need a Mac with Xcode installed. For Android, ensure you have an emulator running or a device
connected.

### Android:

```bash
expo run:android
```

or

```bash
npm run android
```

### Web

Web is not supported

## Clear project

To clear project run

```bash
 npx expo start -c
```

## Tests

To run all tests run this command:

```bash
npm test 
```

## Screenshots

Note: In time of taking the screenshots, https://m.media-amazon.com/images/ stopped working,

<p float="left">
  <img src="screenshots/img_1.png" alt="Screenshot 1" width="200" />
  <img src="screenshots/img_2.png" alt="Screenshot 2" width="200" />
</p>

<p float="left">
  <img src="screenshots/img_3.png" alt="Screenshot 3" width="200" />
  <img src="screenshots/img_4.png" alt="Screenshot 4" width="200" />
</p>

<p float="left">
  <img src="screenshots/img_5.png" alt="Screenshot 5" width="200" />
</p>
