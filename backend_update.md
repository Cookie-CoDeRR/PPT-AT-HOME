# Backend Update Specifications

This document outlines the API requirements for the newly implemented `NewGammaModal` UI (the "start greeting page"). Backend engineers must implement these endpoints to make the frontend features functional.

## 1. Blank Document Initialization

The new UI allows users to create a "New blank [type]" with a specific aspect ratio/layout without necessarily using AI generation right away.

**Endpoint:** `POST /api/documents`
**Purpose:** Creates a new empty document with the requested formatting.

**Request Body:**
```json
{
  "type": "presentation" | "document" | "social" | "webpage" | "graphic",
  "layoutId": "fluid" | "16:9" | "4:3"
}
```

**Response (201 Created):**
```json
{
  "id": "doc_12345",
  "title": "Untitled Presentation",
  "type": "presentation",
  "layoutId": "16:9",
  "slides_json": [],
  "createdAt": "2026-08-08T10:00:00Z"
}
```

## 2. Workspace Templates API

The modal includes a section for "Workspace templates" where users can reuse their past creations as templates. 

### A. List Workspace Templates
**Endpoint:** `GET /api/templates/workspace`
**Purpose:** Retrieves all templates saved by the user or their workspace.

**Response (200 OK):**
```json
{
  "templates": [
    {
      "id": "tpl_001",
      "name": "Q3 Marketing Report",
      "thumbnailUrl": "https://example.com/thumb.jpg",
      "type": "presentation"
    }
  ]
}
```

### B. Save as Workspace Template
**Endpoint:** `POST /api/templates/workspace`
**Purpose:** Saves an existing document/presentation as a reusable template.

**Request Body:**
```json
{
  "sourceDocumentId": "doc_12345",
  "templateName": "Company All-Hands Theme"
}
```

**Response (201 Created):**
```json
{
  "id": "tpl_002",
  "name": "Company All-Hands Theme",
  "status": "success"
}
```

## 3. Shared With You API

The new "Shared with you" view requires an endpoint to fetch documents that others have shared with the user.

### A. List Shared Documents
**Endpoint:** `GET /api/shared`
**Purpose:** Retrieves presentations/documents shared with the user.

**Query Parameters:**
- `filter`: `all` | `recent` | `favorites` (default: `all`)
- `sort`: `last_edited` | `title` | `created_at` (default: `last_edited`)

**Response (200 OK):**
```json
{
  "shared_documents": [
    {
      "id": "doc_shared_001",
      "title": "Unit - V",
      "thumbnailUrl": "https://example.com/thumb2.jpg",
      "owner": {
        "name": "Jane Doe",
        "initials": "JD",
        "avatarColor": "#06b6d4"
      },
      "lastEdited": "2025-12-01T10:00:00Z"
    }
  ]
}
```

## 4. Search Integration (Cmd+K)

The `Cmd+K` button has been updated to prompt for "New Gamma" creation by default, but search is still accessible. The backend should ensure the `GET /api/history` endpoint is highly performant as it is queried to populate the search index for the user's past files. No immediate changes required here if `GET /api/history` is already optimized.

## 5. Workspace Profile Menu

The new Workspace Profile Menu in the top left corner of the secondary sidebar requires an endpoint to fetch the workspace details (name, plan, member count).

### A. Get Workspace Info
**Endpoint:** `GET /api/workspace`
**Purpose:** Retrieves the current active workspace information to populate the profile menu.

**Important Note for Backend:**
The workspace name and initials are dynamic and depend on the currently logged-in user (e.g., if the user is "User", the workspace should be named "User's Workspace" with initials "U"). The backend must ensure it returns the correct name corresponding to the user session.

**Response (200 OK):**
```json
{
  "id": "workspace_123",
  "name": "User's Workspace",
  "initials": "U",
  "plan": "Free",
  "memberCount": 1,
  "settingsUrl": "/settings/workspace"
}
```

## 6. Settings & Workspace Updates

The new "Settings" page allows the user to view and edit their basic workspace information. When the user edits their workspace logo or name on this page, the frontend will send an update request.

### A. Update Workspace Info
**Endpoint:** `PUT /api/workspace`
**Purpose:** Updates the workspace name and/or logo.

**Note for Backend Developer:** 
The frontend currently reads the uploaded logo file as a base64 Data URL and passes it to the state. When `PUT /api/workspace` is implemented, the backend will need to accept this base64 string (or the API should be changed to use `multipart/form-data`), store the image in an S3 bucket or local storage, and return the permanent public URL to the frontend.

**Payload:**
```json
{
  "name": "New Team Name",
  "logoUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..." // Or binary if changed to multipart
}
```

**Response (200 OK):**
```json
{
  "id": "workspace_123",
  "name": "New Team Name",
  "initials": "NT",
  "status": "success"
}
```
