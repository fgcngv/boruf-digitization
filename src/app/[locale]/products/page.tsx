import Link from "next/link";

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import { products } from "@/lib/products";


export default function ProductsPage(){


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
Our Products
</p>



<h1

className="
mt-4
text-5xl
font-bold
text-white
"

>
Digital Solutions For Organizations
</h1>



<p

className="
mt-6
text-xl
text-slate-300
"

>
BORUF DIGITIZATION provides software solutions
designed to help schools, hospitals, and businesses
operate efficiently.
</p>


</div>



<div

className="
mt-12
grid
gap-8
md:grid-cols-3
"

>


{

products.map((product)=>(


<div

key={product.slug}

className="
rounded-2xl
border
border-white/10
bg-white/5
p-6
"

>


<h2

className="
text-xl
font-bold
text-white
"

>

{product.title}

</h2>



<p

className="
mt-4
text-slate-400
"

>

{product.shortDescription}

</p>



<Link

href={`/products/${product.slug}`}

className="
mt-6
inline-block
text-blue-400
hover:text-blue-300
"

>

View Details →

</Link>


</div>


))

}


</div>


</Container>

</Section>


</main>

)

}