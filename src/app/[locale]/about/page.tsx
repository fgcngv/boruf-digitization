

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import { company } from "@/lib/company";


export default function AboutPage(){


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

About Us

</p>



<h1

className="
mt-4
text-5xl
font-bold
text-white
"

>

Building Africa's Digital Future

</h1>



<p

className="
mt-6
text-xl
leading-8
text-slate-300
"

>

{company.introduction}

</p>



</div>


</Container>

</Section>





<Section>

<Container>


<div className="
grid
gap-8
md:grid-cols-2
">


<div

className="
rounded-2xl
border
border-white/10
bg-white/5
p-8
"

>

<h2

className="
text-2xl
font-bold
text-white
"

>

Our Vision

</h2>


<p

className="
mt-4
text-slate-300
"

>

{company.vision}

</p>


</div>




<div

className="
rounded-2xl
border
border-white/10
bg-white/5
p-8
"

>

<h2

className="
text-2xl
font-bold
text-white
"

>

Our Mission

</h2>


<p

className="
mt-4
text-slate-300
"

>

{company.mission}

</p>


</div>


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

Our Core Values

</h2>



<div

className="
mt-10
grid
gap-6
md:grid-cols-2
"

>


{
company.values.map((value)=>(


<div

key={value.title}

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
font-semibold
text-white
"

>

{value.title}

</h3>


<p

className="
mt-3
text-slate-400
"

>

{value.description}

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

Our Technology Areas

</h2>



<div

className="
mt-8
flex
flex-wrap
gap-4
"

>


{
company.technologies.map((tech)=>(


<div

key={tech}

className="
rounded-full
border
border-white/10
bg-white/5
px-5
py-3
text-slate-300
"

>

{tech}

</div>


))

}


</div>


</Container>

</Section>


</main>

)

}