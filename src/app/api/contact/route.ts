import { Resend } from "resend";

import { NextResponse } from "next/server";


const resend = new Resend(
process.env.RESEND_API_KEY
);



export async function POST(
request: Request
){

try{


const body = await request.json();


const {
name,
email,
organization,
message
}=body;



if(
!name ||
!email ||
!message
){

return NextResponse.json(

{
error:"Required fields missing"
},

{
status:400
}

);

}



const emailResult = await resend.emails.send({

    from:
    "BORUF Website <onboarding@resend.dev>",
  
    to:
    ["birhanugezahegn099@gmail.com"],
  
    subject:
    `New Contact Message from ${name}`,
  
    html:
    `<h1>Test</h1>`
  
  });
  
  
  console.log(
  "RESEND RESULT:",
  emailResult
  );
return NextResponse.json({

success:true

});



}

catch(error){


console.error(error);


return NextResponse.json(

{
error:"Failed to send message"
},

{
status:500
}

);


}

}