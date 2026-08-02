import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import ProductCard from "./ProductCard";

import { products } from "@/lib/products";


export default function Products(){


return (

<Section>

<Container>


<div
className="
text-center
max-w-3xl
mx-auto
"
>

<h2
className="
text-4xl
font-bold
text-white
"
>

Our Digital Products

</h2>


<p
className="
mt-4
text-slate-300
"
>

Ready-to-use software solutions
designed to transform organizations.

</p>


</div>




<div
className="
mt-12
grid
gap-8
lg:grid-cols-3
"
>

{
products.map((product)=>(

<ProductCard

key={product.title}

{...product}

/>

))

}


</div>


</Container>

</Section>

)

}