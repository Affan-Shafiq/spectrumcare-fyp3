### For each page and card:
1. What data does it display? 
   - Example: total users, daily active users, growth percentage, revenue, etc.
2. What time range does it represent?
   - Today, last 7 days, last month, all time?
3. How often should it update?
   - On page load
   - On refresh button
   - Real-time updates
4. Who is allowed to see it?
   - Admin only
   - All logged-in users
   - Role-based access
### Create a simple document listing:
- Page name
- Components on that page
- Data source per component
- Update behavior
### **How Backend will work** :
- Backend layer + Firebase
  - React -> Backend API -> Firebase
- Backend Handles:
   - Aggregations (totals, percentages and trends for graphs)
   - Validation
   - Security Rules
- Frontend only consumes clean APIs


actual requirements start here ↓
---
---
---

## Page 0: "Login portal" ( address/login ) :

- At the moment no structure in firebase for separation in admin functionality
   1. Make admin table for auth:
      - **Cnic** → *primary key*
      - Full Name
      - Phone
      - Email
      - "Sirf aik admin ho ga"
      - "Moderators ka role hona chahiye ham as an admin 24/7 moderation tou nhi kr sakty"
   2. Make Moderators table with same stuff.

## Page 1: "Main Dashboard" ( address/dashboard ) :

## Page 2: "User Activity" ( address/user-activity ) :

## Page 3: "ML Reports" ( address/ml-reports ) :

## Page 4: "Community" ( address/community ) :

## Page 5: "Content" ( address/content ) :

## Page 6: "Therapists" ( address/therapists ) :

### Therapists schema:
- ?

### Top cards for statistics (4):
- total applications
- pending review
- under review
- approved
 
### Actual Applications section:
   - row by row view of therapists who applied for verification
   - fields:
      - name
      - specialization
      - experience
      - location
      - status (flags like pending)
      - actions ( approve / disapprove / view details )
        - **approve** : turns the "status" flag in the respective "Therapists" document to 'approved'
        - **disapprove** : turns the "status" flag in the respective "Therapists" document to 'disapproved', and **<u>when that person looks at their status they see "disapproved"</u>** *...and a button for try again appears (?)*
        - **view details** : view the details of the applicant.
          - personal information:
            - name
            - mail
            - phone
            - location
            - applied date
          - professional details:
            - experience : ~ years
          - specializations:
            - tags
          - qualifications:
            - all the qualifications  *in scanned form? or plain text?*
          - documents:
            - license
            - certificate  (?)
            - resume
### Approved Therapists List ( + view details )
<div style="margin-left: 2em;">

### → Recently Approved Therapists Sublist (upto a week ? )
</div>

### Disapproved Therapists List ( + view details )


### QUERIES :
1. Application status deals with which flag in the current schema? "isVerified" or "status" ?
2. Should we add "Application" subdocument in the therapists schema? **Easier handling of applications...**
3. Timestamps needed for application approval time.
4. Qualifications + Documents storage how??
5. (IN MOBILE APP) are we showing anything to the therapist whose application got rejected?
6. Should we keep details of disapproved/rejected therapists?
   1. To prevent duplication attempts.
   2. in case we do show a 'submit another request' to the rejected therapist on the mobile app.
