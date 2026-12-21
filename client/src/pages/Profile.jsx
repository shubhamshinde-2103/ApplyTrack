import { useState,useEffect } from "react";
function Profile() {

    const [name,setName] = useState("");
    const [email,setEmail] =useState("");
    const [collageName,setCollageName]=useState("");
    const [degree,setDegree] = useState("");
    const [skills,setSkills] = useState("");
    const [about,setAbout] = useState("");
    const [isEditing,setIsEditing] = useState(false);
    const [originalData,setOriginalData]=useState();
    const [isProfileLoaded, setIsProfileLoaded] = useState(false);

    useEffect(()=>{
        if(!isProfileLoaded) return;
        localStorage.setItem(
            "profile",JSON.stringify({name,email,collageName,degree,skills,about})
        )
    },[isProfileLoaded,name,email,collageName,degree,skills,about]);

    useEffect(()=>{
       const savedProfile =  localStorage.getItem("profile");

       if(savedProfile){
        const parsedProfile = JSON.parse(savedProfile)
         setName(parsedProfile.name); setEmail(parsedProfile.email); setCollageName(parsedProfile.collageName); setDegree(parsedProfile.degree); setSkills(parsedProfile.skills); setAbout(parsedProfile.about);
       }
       setIsProfileLoaded(true);
    },[]);
    return (
        <div>
            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">
                    My Profile
                </h1>
                <p className="text-gray-500 mt-1">
                    Manage your personal information and professional details.
                </p>
            </div>

            {/* Main Profile Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                {/* Dark Profile Header */}
                <div className="bg-gray-900 p-8">
                    <div className="flex items-center gap-5">

                        {/* Avatar */}
                        <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center">
                            <span className="text-white text-3xl font-bold">
                                {name.charAt(0).toUpperCase() || "!"}
                            </span>
                        </div>

                        {/* User Details */}
                        <div>
                            <h2 className="text-2xl font-bold text-white">
                                {name || "Enter Your Name"}
                            </h2>
                            <p className="text-gray-300 mt-1">
                                {degree || "Enter Branch"}
                            </p>
                            <p className="text-gray-400 text-sm mt-1">
                                {collageName || "Enter Collage Name"}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Profile Information */}
                <div className="p-8">

                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Personal Information
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Your basic personal details.
                            </p>
                        </div>

                        {isEditing ? (
                            <div className="flex gap-3">
                            <button
                             onClick={() =>{
                                if (name.trim() === "") {
                                    alert("Please enter a name");
                                     return;
                              }
                              if(!email.includes("@") || !email.includes(".")){
                                    alert("please enter a valid email")
                                    return;
                                }
                              setIsEditing(false) }}
                             
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                                 >
                                Save Changes
                            </button>
                            <button 
                            onClick={()=> {setName(originalData.name); setEmail(originalData.email); setCollageName(originalData.collageName); setDegree(originalData.degree); setSkills(originalData.skills); setAbout(originalData.about); 
                                setIsEditing(false);
                                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm font-medium transition"
                            }}>Cancel</button>
                            </div>
                            ) : (
                            <button
                                onClick={() => {setOriginalData({name:name,email:email,collageName:collageName,degree:degree,skills:skills,about:about}); setIsEditing(true)}}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                            >
                                Edit Profile
                            </button>
                            
                        )}
                    </div>

                    {/* Form Fields */ }
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                               Enter Your Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e)=>setName(e.target.value)}
                                placeholder="Enter yout Name"
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                                
                                placeholder="Enter your email"
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none"
                            />
                        </div>

                        {/* College */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                College
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your Collage Name..."
                                value={collageName}
                                onChange={(e)=>setCollageName(e.target.value)}
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none"
                            />
                        </div>

                        {/* Degree */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Degree / Branch
                            </label>
                            <input
                                type="text"
                                value={degree}
                                onChange={(e)=>setDegree(e.target.value)}
                                placeholder="Degree/Branch"
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none"
                            />
                        </div>

                        {/* Skills */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Technical Skills
                            </label>
                            <input
                                type="text"
                                value={skills}
                                onChange={(e)=>setSkills(e.target.value)}
                                placeholder="React, Node.js, MongoDB..."
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none"
                            />
                        </div>

                        {/* About */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                About Me
                            </label>
                            <textarea
                                rows="4"
                                value={about}
                                onChange={(e)=>setAbout(e.target.value)}
                                placeholder="Write something about yourself..."
                                readOnly={!isEditing}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 outline-none resize-none"
                            ></textarea>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default Profile;

