# BloodConnect  
Problem statement:  
During medical emergencies, finding a suitable blood donor quickly can be difficult. Patients and their families may struggle to locate donors with the required blood group, while willing donors may not be aware of nearby blood requirements.CONNECT is a full stack web application which provides a common platform where donors can register, users can search for donors, and hospitals or individuals can submit emergency blood requests. The system aims to simplify communication, improve accessibility to donor information, and reduce the time spent searching for potential donors.  

Approach/Explanation:  
The project follows a full-stack web development approach using HTML, CSS, JavaScript, Node.js, and Express.js.  
The frontend is developed using HTML for page structure, CSS for styling, and JavaScript for user interactions and dynamic content. It provides separate pages for donor registration, donor searching, blood requests, and emergency request management.  
The backend is developed using Node.js and Express.js. It provides REST APIs that handle donor information and blood requests. The frontend communicates with these APIs to submit and retrieve data.  
The main modules of the application are:
1. Donor Registration: Allows willing donors to enter their personal and blood group details.
2. Donor Management: Displays registered donors and allows users to search based on blood group and location.
3. Blood Request: Allows users to submit details regarding required blood, hospital, and location.
4. Emergency Requests: Displays active blood requests and provides options to find donors or submit a new request.
5. Request Status Management: Can allow users to mark a request as fulfilled once blood has been found.
The current prototype uses JavaScript arrays on the backend for temporary data storage. MongoDB can be integrated in a future phase to provide persistent data storage.

User Instructions:  
1. Open the CONNECT homepage.
2. Select the donor registration option to register as a blood donor.
3. Enter the required details and submit the registration form.
4. Open the Find Donors page to view registered donors.
5. Search for donors using the available blood group or location filters.
6. Select the Request Blood option to submit a blood requirement.

1) Enter the required blood group, hospital details, location, and other necessary information.
2) Open the Emergency page to view active blood requests.
3) Use the Find Donors option to search for potential donors.
4) Once blood has been found, use the Mark as Fulfilled option to close the request, if implemented.

Screenshots:
