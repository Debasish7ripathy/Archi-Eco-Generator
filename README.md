# Archi-Eco Generator

Welcome to the Archi-Eco Generator! This is an AI-powered application that generates sustainable and energy-efficient architecture designs, complete with visual concepts for exterior and interior spaces.

![alt text](image.png)

## Features

-   **AI-Powered Design:** Leverages the Google Gemini API to generate detailed architectural concepts based on user-defined parameters.
-   **Customizable Inputs:** Specify climate, location, building type, and style preferences.
-   **Consistent Visuals:** Generates a unique "Style ID" to ensure all images (exterior, interior) share a cohesive aesthetic.
-   **Conceptual Imagery:** Uses Imagen models to create high-quality visualizations of the architectural design from multiple angles.
-   **Image Editing Studio:** Upload your own reference images or sketches, edit prompts, and generate new, custom views.
-   **Dark Mode:** A sleek, themeable interface for comfortable viewing in any lighting.
-   **Zero-Build Setup:** Runs directly in the browser using ES Modules and import maps, no `npm install` required.

## Tech Stack

-   **Frontend:** React 18 & TypeScript
-   **AI Engine:** Google Gemini API (`@google/genai`)
    -   `gemini-2.5-flash` for text and prompt generation.
    -   `imagen-4.0-generate-001` for initial image generation.
    -   `gemini-2.5-flash-image-preview` for advanced image editing.
-   **Styling:** Tailwind CSS
-   **Dependencies:** Served via CDN using Import Maps.

## Installation and Setup

This project is designed to run directly in the browser without a package manager like npm or a bundler like Vite/Webpack.

### 1. Get your Gemini API Key

-   Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create an API key.
-   Copy the key and keep it safe.

### 2. Configure the API Key

Since this application runs entirely in the browser, you need to place your API key directly into the code.

-   Open the file: `services/geminiService.ts`
-   Find the following line at the top of the file:
    ```typescript
    const API_KEY = process.env.API_KEY;
    ```
-   Replace `process.env.API_KEY` with your actual API key in quotes:
    ```typescript
    // Replace "YOUR_API_KEY_HERE" with the key you got from Google AI Studio
    const API_KEY = "YOUR_API_KEY_HERE";
    ```

> **IMPORTANT SECURITY NOTE:** Do not commit this file with your API key to a public repository like GitHub. This method is suitable for local development and testing only.

### 3. Run the Application with a Local Server

You cannot simply open `index.html` from your file system due to browser security policies (CORS) for ES Modules. You must serve the files from a local web server.

The easiest way to do this is with the **Live Server** extension in Visual Studio Code.

-   **Install VS Code:** If you don't have it, [download it here](https://code.visualstudio.com/).
-   **Install Live Server:**
    1.  Open VS Code.
    2.  Go to the Extensions view (click the square icon on the sidebar or press `Ctrl+Shift+X`).
    3.  Search for "Live Server" by Ritwick Dey.
    4.  Click "Install".
-   **Start the Server:**
    1.  Open the project folder in VS Code.
    2.  Right-click on the `index.html` file in the file explorer.
    3.  Select "Open with Live Server".

Your default web browser will open automatically to the correct address (e.g., `http://127.0.0.1:5500`), and the application will be running.

## How to Use

1.  The application loads with an example design pre-filled in the form.
2.  Click **"Generate Example Design"** to see the AI in action immediately.
3.  Alternatively, fill out the **"Custom Design"** form with your own specifications.
4.  Click **"Generate Sustainable Design"**.
5.  Wait for the AI to generate the description and prepare the image prompts.
6.  Once the results appear, click the **"Generate View"** button on any of the conceptual visual cards to generate an image.
7.  Use the **"Image Generation Studio"** to upload your own images and create custom views.
