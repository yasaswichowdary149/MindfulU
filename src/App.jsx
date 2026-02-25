import React, { useState } from "react";

const styles = `
body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#E7DDA6}
.nav{display:flex;justify-content:space-between;align-items:center;padding:16px 40px;background:#E7DDA6;border-bottom:1px solid #ddd}
.logo{display:flex;align-items:center;font-weight:700;font-size:20px;gap:8px}
.brain{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(45deg,#3b82f6,#8b5cf6);color:white}
.menu{display:flex;gap:22px;align-items:center}
.menu button{background:none;border:none;font-size:14px;cursor:pointer}
.loginBtn{background:#3b82f6;color:white;border:none;padding:8px 16px;border-radius:8px}
.hero{max-width:1200px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:60px 40px}
.hero h1{font-size:64px;margin:0 0 20px 0}
.hero p{color:#333;line-height:1.6}
.btnRow{display:flex;gap:16px;margin-top:20px}
.primary{background:#3b82f6;color:white;border:none;padding:16px 28px;border-radius:12px}
.secondary{background:white;border:none;padding:16px 28px;border-radius:12px}
.imgGrid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.bigImg{height:320px;width:100%;object-fit:cover;border-radius:24px}
.smallCol{display:grid;gap:20px}
.smallImg{height:150px;width:100%;object-fit:cover;border-radius:24px}
.section{background:#E7DDA6;min-height:100vh}
.sectionInner{max-width:1100px;margin:auto;padding:60px 40px;display:grid;grid-template-columns:1fr 1fr;gap:40px}
.section img{width:100%;height:360px;object-fit:cover;border-radius:24px}
.backWrap{text-align:center;margin-top:40px}
.backBtn{background:black;color:white;border:none;padding:10px 22px;border-radius:8px}
.card{background:white;padding:24px;border-radius:12px;margin-bottom:20px}
.loginBox{background:white;padding:40px;border-radius:16px;width:340px;margin:auto;margin-top:120px;box-shadow:0 10px 25px rgba(0,0,0,0.1)}
.loginBox input{width:100%;padding:12px;margin-bottom:10px;border:1px solid #ccc;border-radius:6px}
.fullCenter{display:flex;justify-content:center}
`;

const USERS = [
  {name:"Rahul",email:"rahul@mail.com"},
  {name:"Ananya",email:"ananya@mail.com"},
  {name:"Priya",email:"priya@mail.com"}
];

const RESOURCES = [
  "Stress Management Guide",
  "Student Anxiety Toolkit",
  "Meditation for Focus",
  "Exam Pressure Support",
  "Sleep & Mental Health"
];

const BOOKINGS = [
  {student:"Rahul",type:"Therapy"},
  {student:"Priya",type:"Therapy"},
  {student:"Ananya",type:"Support"}
];

let USER_SUBMISSIONS = [];

function Logo(){
  return (
    <div className="logo">
      <div className="brain">🧠</div>
      MindfulU
    </div>
  )
}

function Navbar({navigate}){
  return (
    <nav className="nav">
      <div onClick={()=>navigate("home")} style={{cursor:"pointer"}}>
        <Logo/>
      </div>

      <div className="menu">
        <button onClick={()=>navigate("home")}>Home</button>
        <button onClick={()=>navigate("about")}>About Us</button>
        <button onClick={()=>navigate("help")}>Get Help</button>
        <button onClick={()=>navigate("experts")}>Our Experts</button>
        <button onClick={()=>navigate("media")}>Media & Awards</button>
        <button onClick={()=>navigate("helpline")}>Free Helpline</button>
        <button onClick={()=>navigate("adminLogin")}>Admin</button>
        <button onClick={()=>navigate("login")} className="loginBtn">Login</button>
      </div>
    </nav>
  )
}

function BackBottom({navigate}){
  return (
    <div className="backWrap">
      <button onClick={()=>navigate("home")} className="backBtn">Back to Home</button>
    </div>
  )
}

function HomePage({navigate}){
  return (
    <div>
      <Navbar navigate={navigate}/>

      <div className="hero">
        <div>
          <h1>Focus on your mental health first</h1>

          <p>
            MindfulU is a mental health support platform built especially for
            students. It helps students access professional counseling,
            self‑help mental wellness resources, and supportive communities.
          </p>

          <p>
            Our goal is to create a safe digital environment where students can
            talk openly about their emotions, reduce stress, improve focus,
            and develop healthy habits for life.
          </p>

          <div className="btnRow">
            <button onClick={()=>navigate("login")} className="primary">Student Login</button>
            <button onClick={()=>navigate("help")} className="secondary">Get Help</button>
          </div>
        </div>

        <div className="imgGrid">
          <img src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70" className="bigImg"/>
          <div className="smallCol">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" className="smallImg"/>
            <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773" className="smallImg"/>
          </div>
        </div>

      </div>
    </div>
  )
}

function Section({navigate,title,children,image}){
  return (
    <div className="section">
      <Navbar navigate={navigate}/>

      <div className="sectionInner">
        <div>
          <h1>{title}</h1>
          {children}
          <BackBottom navigate={navigate}/>
        </div>

        <img src={image}/>
      </div>
    </div>
  )
}

function About({navigate}){
  return (
    <Section navigate={navigate} title="About MindfulU" image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f">
      <p>
        MindfulU is a digital mental‑health support platform created especially
        for students who face academic pressure, stress, anxiety and emotional
        challenges during their education journey.
      </p>

      <p>
        Our platform connects students with certified psychologists, trained
        counsellors and supportive peer communities where they can openly share
        their thoughts without fear or judgement.
      </p>

      <p>
        We believe mental health is just as important as physical health. Our
        mission is to make professional support accessible, affordable and
        comfortable for every student.
      </p>
    </Section>
  )
}

function Help({navigate}){
  return (
    <Section navigate={navigate} title="Mental Health Support" image="https://images.unsplash.com/photo-1516307365426-bea591f05011">
      <p>
        MindfulU offers multiple ways for students to receive help depending on
        what they are going through emotionally or mentally.
      </p>

      <ul>
        <li>Online counselling sessions with mental‑health professionals</li>
        <li>Self‑help guides for stress, anxiety and burnout</li>
        <li>Student peer‑support communities</li>
        <li>Meditation, focus and mindfulness resources</li>
        <li>Guidance for exam stress and personal challenges</li>
      </ul>

      <p>
        Our goal is to ensure that no student feels alone when dealing with
        mental health difficulties.
      </p>
    </Section>
  )
}

function Experts({navigate}){
  return (
    <Section navigate={navigate} title="Our Mental Health Experts" image="https://images.unsplash.com/photo-1559839734-2b71ea197ec2">
      <p>
        Our expert team includes licensed psychologists, therapists and
        counsellors who specialise in student mental wellbeing.
      </p>

      <p>
        They help students manage anxiety, depression, academic stress,
        relationship concerns and personal growth through professional therapy
        sessions and supportive conversations.
      </p>

      <p>
        Every expert on MindfulU is trained to provide compassionate,
        confidential and evidence‑based support.
      </p>
    </Section>
  )
}

function Media({navigate}){
  return (
    <Section navigate={navigate} title="Media & Recognition" image="https://images.unsplash.com/photo-1492724441997-5dc865305da7">
      <p>
        MindfulU has gained recognition for its efforts in improving awareness
        about student mental health and emotional wellbeing.
      </p>

      <p>
        Our initiatives have been featured in educational forums, student
        wellbeing programs and digital health discussions focusing on the
        importance of mental‑health support in universities.
      </p>

      <p>
        We continue working with institutions and communities to build a
        healthier and more supportive environment for students.
      </p>
    </Section>
  )
}

function Helpline({navigate}){
  return (
    <Section navigate={navigate} title="24/7 Student Mental Health Helpline" image="https://images.unsplash.com/photo-1584515933487-779824d29309">
      <p>
        If you are feeling overwhelmed, anxious or emotionally distressed,
        immediate help is available. Our helpline connects students with
        trained listeners who provide guidance and emotional support.
      </p>

      <p>
        You can talk about academic pressure, loneliness, relationships or
        anything affecting your mental wellbeing.
      </p>

      <p><strong>Helpline:</strong> +91 99999 12345</p>
      <p>Available 24 hours a day for students who need support.</p>
    </Section>
  )
}

function LoginPage({navigate}){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  function login(){
    if(email==="student@mindfulu.com" && password==="1234"){
      navigate("dashboard");
    }else{
      setError("Invalid student login credentials");
    }
  }

  return (
    <div className="fullCenter">
      <div className="loginBox">
        <h2>Student Login</h2>

        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password"/>

        {error && <p style={{color:"red"}}>{error}</p>}

        <button onClick={login} className="primary" style={{width:"100%"}}>Login</button>

        <BackBottom navigate={navigate}/>
      </div>
    </div>
  )
}

function AdminLogin({navigate}){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  function login(){
    if(email==="admin@mindfulu.com" && password==="admin123"){
      navigate("admin");
    }else{
      setError("Invalid admin credentials");
    }
  }

  return (
    <div className="fullCenter">
      <div className="loginBox">
        <h2>Admin Login</h2>

        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Admin Email"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password"/>

        {error && <p style={{color:"red"}}>{error}</p>}

        <button onClick={login} className="primary" style={{width:"100%"}}>Login</button>

        <BackBottom navigate={navigate}/>
      </div>
    </div>
  )
}

function AdminPage({navigate}){

  const therapyCount = BOOKINGS.filter(b=>b.type==="Therapy").length;
  const supportCount = BOOKINGS.filter(b=>b.type==="Support").length;

  return (
    <div className="section">
      <Navbar navigate={navigate}/>

      <div style={{maxWidth:1100,margin:"auto",padding:"60px 40px"}}>
        <h1 style={{marginBottom:30}}>🛠️ Admin Dashboard</h1>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>

          <div className="card">
            <h3>📚 Mental Health Resources</h3>
            {RESOURCES.map(r=> <p key={r}>• {r}</p>)}
          </div>

          <div className="card">
            <h3>📊 Counselling Sessions</h3>
            <p>🧠 Therapy Sessions Booked: {therapyCount}</p>
            <p>🤝 Support Sessions Booked: {supportCount}</p>
          </div>

          <div className="card">
            <h3>👨‍🎓 Registered Users</h3>
            {USERS.map(u=> <p key={u.email}>• {u.name} — {u.email}</p>)}
          </div>

          <div className="card">
            <h3>📝 Therapy Booking Requests</h3>

            {USER_SUBMISSIONS.length===0 && <p>No bookings yet</p>}

            {USER_SUBMISSIONS.map((u,i)=>(
              <div key={i} style={{border:"1px solid #eee",padding:10,borderRadius:8,marginTop:10}}>
                <strong>👤 {u.name}</strong>
                <p>📧 {u.email}</p>
                <p>📱 {u.mobile}</p>
                <p>🧠 {u.issue}</p>
              </div>
            ))}

          </div>

        </div>

        <BackBottom navigate={navigate}/>
      </div>
    </div>
  )
}

function UserDashboard({navigate}){
  return (
    <div className="section">
      <Navbar navigate={navigate}/>

      <div className="sectionInner">
        <div>
          <h1>Welcome to MindfulU</h1>

          <p>
            Here you can connect with professional therapists and book a
            counselling session to discuss your mental health concerns.
          </p>

          <button className="primary" onClick={()=>navigate("bookTherapy")}>Book a Therapy Session</button>

          <BackBottom navigate={navigate}/>
        </div>

        <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"/>
      </div>
    </div>
  )
}

function TherapyForm({navigate}){
  const [form,setForm]=useState({name:"",age:"",gender:"",email:"",mobile:"",issue:""});

  function submit(){
    USER_SUBMISSIONS.push(form);
    alert("Therapy request submitted successfully");
    navigate("dashboard");
  }

  return (
    <div className="fullCenter">
      <div className="loginBox" style={{width:420}}>
        <h2 style={{marginBottom:20}}>🧠 Book Therapy Session</h2>

        <label>Full Name</label>
        <input placeholder="Enter your full name" onChange={e=>setForm({...form,name:e.target.value})}/>

        <label>Age</label>
        <input placeholder="Enter your age" onChange={e=>setForm({...form,age:e.target.value})}/>

        <label>Gender</label>
        <input placeholder="Male / Female / Other" onChange={e=>setForm({...form,gender:e.target.value})}/>

        <label>Email Address</label>
        <input placeholder="Enter your email" onChange={e=>setForm({...form,email:e.target.value})}/>

        <label>Mobile Number</label>
        <input placeholder="Enter mobile number" onChange={e=>setForm({...form,mobile:e.target.value})}/>

        <label>Mental Health Concern</label>
        <input placeholder="Briefly describe your concern" onChange={e=>setForm({...form,issue:e.target.value})}/>

        <button className="primary" onClick={submit} style={{marginTop:15,width:"100%"}}>Submit Therapy Request</button>

        <BackBottom navigate={navigate}/>
      </div>
    </div>
  )
}

export default function App(){
  const [page,setPage] = useState("home")

  return (
    <>
      <style>{styles}</style>
      {page === "about" && <About navigate={setPage}/>}
      {page === "help" && <Help navigate={setPage}/>}
      {page === "experts" && <Experts navigate={setPage}/>}
      {page === "media" && <Media navigate={setPage}/>}
      {page === "helpline" && <Helpline navigate={setPage}/>}
      {page === "login" && <LoginPage navigate={setPage}/>}
      {page === "adminLogin" && <AdminLogin navigate={setPage}/>}
      {page === "admin" && <AdminPage navigate={setPage}/>}
      {page === "dashboard" && <UserDashboard navigate={setPage}/>}
      {page === "bookTherapy" && <TherapyForm navigate={setPage}/>}
      {page === "home" && <HomePage navigate={setPage}/>}
    </>
  )
}
