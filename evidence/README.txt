DISCOVER ISLAMABAD – TESTING AND DEBUGGING EVIDENCE

1. Colour Contrast Issue

Problem:
The initial accessibility test identified insufficient colour contrast in the website header, navigation links and Save Place buttons.

Solution:
I changed the copper colour to a darker shade in the CSS file to improve readability and accessibility.

Result:
The homepage accessibility score improved from 96 to 100.

2. External Image Issue

Problem:
Images were loaded directly from Wikimedia Commons, which caused third-party cookie warnings and external network requests.

Solution:
I downloaded the images, stored them in a local images folder and updated the image paths in the HTML and JavaScript files.

Result:
The website no longer depends on external image requests for these photographs.

3. Broken Image Issue

Problem:
Some images were not displaying correctly after moving them into the local images folder.

Solution:
I checked the filenames, file extensions and image paths and corrected the mismatches.

Result:
The affected images displayed correctly.

4. CSS Layout Issue

Problem:
A missing closing curly bracket in the CSS file caused the website layout and image formatting to display incorrectly.

Solution:
I identified and corrected the missing bracket.

Result:
The original website design and layout were restored.

5. Final Testing Results

The Attractions page was tested before and after the improvements.

Performance: 88 to 93
Accessibility: 95 to 98
Best Practices: 96 to 96
SEO: 100 to 100

All four final scores were within the green range.

6. Evidence Files

accessibility-fixed.png – Improved homepage accessibility result.

attractions-lighthouse-before.png – Attractions page before improvements.

attractions-lighthouse-after.png – Attractions page after improvements.

The remaining problem screenshots provide additional evidence of issues identified during testing and debugging.