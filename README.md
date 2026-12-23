Security and Performance Review

Security and performance improvements were implemented in the BlogSpace full-stack application to make it safer, more reliable, and efficient.

1. Input Validation

- Added input validation using Express Validator.
- Title must contain at least 3 characters.
- Required fields cannot be empty.
- Content must contain at least 10 characters.
- Invalid data is rejected before it is saved to MongoDB.

Benefit: Prevents invalid and incomplete data from entering the database.

2. CORS Security

- Configured CORS in the Express backend.
- Allowed requests from the authorised frontend origin.
- Configured permitted HTTP methods and request headers.

Benefit: Controls which browser-based frontend origins can access the backend API.

3. Rate Limiting

- Integrated "express-rate-limit".
- Applied rate limiting to authentication routes.
- Limited login and signup requests to 10 requests per 15 minutes.

Benefit: Helps protect authentication routes against excessive repeated requests and brute-force attempts.

4. Environment Variables and Secret Protection

- Stored sensitive configuration in environment variables.
- Used ".env" for MongoDB URI, JWT secret and Cloudinary credentials.
- Added ".env" to ".gitignore".
- Avoided uploading sensitive credentials to GitHub.

Benefit: Keeps important application credentials separate from the source code.

5. Image Optimisation

- Used Cloudinary for image uploads and storage.
- Restricted image uploads to supported image formats.
- Set a maximum image size of 5 MB.
- Applied automatic image quality using "quality: "auto"".
- Used "fetch_format: "auto"" to deliver suitable image formats.
- Applied image resizing transformations with a maximum width and height of 1200 pixels.

Benefit: Helps reduce image size and improve image delivery and website loading performance.

Testing and Verification

The following checks were performed:

- Verified input validation for required fields.
- Tested authentication rate limiting.
- Checked CORS configuration.
- Verified environment variable protection.
- Tested image uploads.
- Confirmed MongoDB Atlas connection.
- Verified retrieval of existing blog articles through the Posts API.
- Confirmed that the existing 11 articles were accessible.

Conclusion

The security and performance review improved the reliability and protection of the BlogSpace application. Input validation, CORS configuration, rate limiting, environment variable protection and image optimisation help make the application more secure and efficient.
