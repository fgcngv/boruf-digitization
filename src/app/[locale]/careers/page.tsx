

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import { team } from "@/lib/team";

import { opportunities } from "@/lib/careers";


export default function CareersPage(){


return (

<main>


<Section>

<Container>


<div className="max-w-4xl">


<p
className="
text-blue-400
font-medium
"
>

Careers

</p>


<h1

className="
mt-4
text-5xl
font-bold
text-white
"

>

Build The Future With BORUF

</h1>



<p

className="
mt-6
text-xl
text-slate-300
"

>

We are building a technology company focused on
software development, artificial intelligence,
and digital transformation.

</p>


</div>


</Container>

</Section>





<Section>

<Container>


<h2

className="
text-4xl
font-bold
text-white
"

>

Our Team

</h2>



<div

className="
mt-8
grid
gap-6
md:grid-cols-2
"

>


{

team.map((member)=>(


<div

key={member.name}

className="
rounded-2xl
border
border-white/10
bg-white/5
p-6
"

>


<h3

className="
text-xl
font-bold
text-white
"

>

{member.name}

</h3>


<p

className="
mt-2
text-blue-400
"

>

{member.role}

</p>


<p

className="
mt-4
text-slate-400
"

>

{member.description}

</p>


</div>


))

}


</div>


</Container>

</Section>





<Section>

<Container>


<h2

className="
text-4xl
font-bold
text-white
"

>

Future Opportunities

</h2>



<div

className="
mt-8
grid
gap-6
md:grid-cols-3
"

>


{

opportunities.map((job)=>(


<div

key={job.title}

className="
rounded-2xl
border
border-white/10
bg-white/5
p-6
"

>


<h3

className="
text-xl
font-bold
text-white
"

>

{job.title}

</h3>


<p

className="
mt-2
text-blue-400
"

>

{job.type}

</p>


<p

className="
mt-4
text-slate-400
"

>

{job.description}

</p>


</div>


))

}


</div>


</Container>

</Section>



</main>

)

}