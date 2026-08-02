import AppLayout from "@/components/layout/AppLayout";


export default function LocaleLayout({

children,

}:{

children: React.ReactNode;

}) {


return (

<AppLayout>

{children}

</AppLayout>

);


}