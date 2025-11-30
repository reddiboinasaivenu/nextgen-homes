# NextGenHomes - Home Remodeling App Blueprint

## Overview

This document outlines the structure, features, and design of the NextGenHomes application. The goal is to create a modern, user-friendly platform for Indian middle-class homeowners to get personalized remodeling recommendations, aesthetic improvements, and expert guidance tailored to their budget and cultural preferences. The application also includes a separate portal for administrators.

## Project Outline

### 1. **Core Technologies**

*   **Frontend:** React (with Vite)
*   **UI Library:** Material-UI
*   **Routing:** React Router
*   **Styling:** CSS-in-JS with Material-UI's `sx` prop

### 2. **Application Structure**

*   **`src/`**
    *   **`components/`**: Reusable UI components.
        *   `Header.jsx`: Application header with navigation.
    *   **`pages/`**: Individual pages of the application.
        *   `Home.jsx`: Landing page with hero and feature sections.
        *   `Login.jsx`: User and Admin login page with role selection.
        *   `Dashboard.jsx`: User dashboard with quick actions and property overview.
        *   `AdminDashboard.jsx`: Admin portal.
        *   `Property.jsx`: Page for submitting property details.
        *   `Recommendations.jsx`: Page for viewing remodeling recommendations.
        *   `Rubrics.jsx`: Page displaying the project evaluation rubrics.
    *   **`App.jsx`**: Main application component with routing and theming.
    *   **`main.jsx`**: Application entry point.

### 3. **Design & Features**

*   **Brand:** NextGenHomes
*   **Target Audience:** Indian Middle-Class Homeowners
*   **Color Palette:** 
    *   Primary: Warm brown/orange (e.g., `#C75A3A`)
    *   Background: Light, soft beige (e.g., `#FAF6F1`)
    *   Text: Dark charcoal/brown.
*   **Typography:** Clean, modern sans-serif fonts with clear hierarchy.
*   **User Dashboard:**
    *   Personalized welcome message and quick actions.
*   **Admin Dashboard:**
    *   Sections for managing properties, recommendations, and users.

## Plan for Current Request

The user wants to add a page to display an evaluation rubric.

1.  **Update Blueprint:** Modify this `blueprint.md` to reflect the new "Rubrics" page.
2.  **Create Rubrics Page:** Create a new file `src/pages/Rubrics.jsx` and implement a table to display the provided rubric data.
3.  **Add Route:** Add a new route in `App.jsx` for the `/rubrics` path.
4.  **Add Navigation:** Add a link to the "Rubrics" page in the `AdminDashboard.jsx` for easy access.
