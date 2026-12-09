    FRONTEND
Do the basic setup component and pages 
npm i react-router-dom axios sweetalert react-icons

Prompt

1. Create a header with Home About Contact Product and a Login and Signup button user custom css and create in react js make sure to make it full responsive for all devices like tab,mobile and laptop  also give me the color combination what you will use so that i can use it in our next page
also add a cart icon using react icons

2. also create a footer for the website website name Shoppy

3. create a signup page where name email pjone password need to console all these data after hitting submit

4. Create Login page by using email and password

5. Add your api and ftech data from api using code 
    const api_url = import.meta.env.VITE_API_URL
    Inside handle submit add this code 
        try {
      const res = await axios.post(`${api_url}/api/user/register`,formData)
      if(res.success){
        alert("Signup Sucesssfully")
      }

      
    } catch (error) {     
      console.log(error);
    }

MERN_SM-2026
Interview
  redux 
  context
----------------
ADMIN PANEL


const [timer,setTimer ]= useState(60)

------------------------
TASK
  Thermal printer price
  thermal printer price bluethooth connection for billing
  react app and express used for bluethooth connection
  Admin product add , 
  Itna asan ho koi bhi add kr skee
Login
  Subscription over log out...message come
Product common no specific
  Ek product khule to sab uske type dikhee
  Ek search bar jaha pr search krne se  jo bhi product hoga dekhegaa...add product...checkout...payment....payment done...then select soft copy and hard copy....hard copy mai printer pr select krna page quality....and otehr features
  Automatic message system....for reminders...of buying product....of offers
  BILLING SOFTWARE
  Very easy to use....We will sell this of Rs 99...like JIO

  uuid gnerate....match with platform
  AUTHENTICATOR

----------------------------------------------------------------

Signup 
Sign In On One Device Only
Category CRUD
Frontend
Prompt for category UI 
6. In this page I need to create a header where a heading that All Categories and also give a button wheb hit that button show a modal in that modal show a input box for categoryName and also show a add button when hit on button console that name...take refernec of ui from shoppy whic i created yesterday

()  element
{} return"# Shoppy-frontend" 
