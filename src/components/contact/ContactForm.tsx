

"use client";


import { useState } from "react";
import { toast } from "sonner";

export default function ContactForm(){


const [loading,setLoading]=useState(false);



async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
  
    e.preventDefault();
  
    console.log("FORM SUBMITTED");
  
  
    try {
  
      setLoading(true);
  
  
      const form = e.currentTarget;
  
  
      const formData = new FormData(form);
  
  
      const data = {
  
        name: formData.get("name"),
  
        email: formData.get("email"),
  
        organization: formData.get("organization"),
  
        message: formData.get("message"),
  
      };
  
  
      console.log("FORM DATA:", data);
  
  
  
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
  
          headers: {
            "Content-Type": "application/json",
          },
  
          body: JSON.stringify(data),
  
        }
      );
  
  
  
      const result = await response.json();
  
  
      console.log("SERVER RESPONSE:", result);
  
  
  
      if(response.ok){
  
  
        toast.success(
          "Message sent successfully!",
          {
            description:
            "BORUF team will contact you soon."
          }
        );
  
  
        form.reset();
  
  
      } else {
  
  
        toast.error(
          "Message failed",
          {
            description:
            result.error || "Please try again."
          }
        );
  
  
      }
  
  
    }
  
    catch(error){
  
  
      console.error(error);
  
  
      toast.error(
        "Something went wrong",
        {
          description:
          "Please check your internet connection."
        }
      );
  
  
    }
  
  
    finally{
  
  
      setLoading(false);
  
  
    }
  
  }
return (

<form

onSubmit={handleSubmit}

className="
space-y-5
rounded-2xl
border
border-white/10
bg-white/5
p-8
"

>


<input

className="
w-full
rounded-xl
border
border-white/10
bg-transparent
px-4
py-3
text-white
outline-none
"
name="name"

placeholder="Your Name"

/>



<input

className="
w-full
rounded-xl
border
border-white/10
bg-transparent
px-4
py-3
text-white
outline-none
"
name="email"
placeholder="Email Address"

/>




<input

className="
w-full
rounded-xl
border
border-white/10
bg-transparent
px-4
py-3
text-white
outline-none
"
name="organization"
placeholder="Organization Name"

/>



<textarea

className="
min-h-32
w-full
rounded-xl
border
border-white/10
bg-transparent
px-4
py-3
text-white
outline-none
"
name="message"
placeholder="Tell us about your project"

/>



<button
type="submit"
disabled={loading}
className="
rounded-xl
bg-blue-600
px-6
py-3
font-medium
text-white
hover:bg-blue-700
"
>

{
loading
?
"Sending..."
:
"Send Message"
}

</button>


</form>

)

}