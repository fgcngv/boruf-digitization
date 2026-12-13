// import { Resend } from "resend";

// import { NextResponse } from "next/server";


// const resend = new Resend(
// process.env.RESEND_API_KEY
// );



// export async function POST(
// request: Request
// ){

// try{


// const body = await request.json();


// const {
// name,
// email,
// organization,
// message
// }=body;



// if(
// !name ||
// !email ||
// !message
// ){

// return NextResponse.json(

// {
// error:"Required fields missing"
// },

// {
// status:400
// }

// );

// }



// const emailResult = await resend.emails.send({

//     from:
//     "BORUF Website <onboarding@resend.dev>",
  
//     to:
//     ["birhanugezahegn099@gmail.com"],
  
//     subject:
//     `New Contact Message from ${name}`,
  
//     html:
//     `<h1>Test</h1>`
  
//   });
  
  
//   console.log(
//   "RESEND RESULT:",
//   emailResult
//   );
// return NextResponse.json({

// success:true

// });



// }

// catch(error){


// console.error(error);


// return NextResponse.json(

// {
// error:"Failed to send message"
// },

// {
// status:500
// }

// );


// }

// }


// src/app/api/contact/route.ts
import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    const emailResult = await resend.emails.send({
      from: "BORUF Website <onboarding@resend.dev>",
      to: ["birhanugezahegn099@gmail.com"], // You can also use process.env.CONTACT_EMAIL
      subject: `New Contact Message from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #2563eb;">New Contact Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Organization:</strong> ${organization || "N/A"}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p><strong>Message:</strong></p>
          <p style="background: #f8fafc; padding: 15px; border-radius: 6px; white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });

    console.log("RESEND RESULT:", emailResult);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}