import Link from "next/link";

import Container from "@/components/ui/Container";


export default function Footer() {

  return (

    <footer
      className="
      border-t
      border-white/10
      bg-[#020617]
      "
    >

      <Container>

        <div
          className="
          py-12
          grid
          md:grid-cols-3
          gap-8
          "
        >

          {/* Company */}

          <div>

            <h3
              className="
              text-xl
              font-bold
              text-white
              "
            >
              BORUF
              <span className="text-blue-500">
                DIGITIZATION
              </span>

            </h3>


            <p
              className="
              mt-4
              text-sm
              text-slate-400
              "
            >
              Digital transformation solutions for organizations
              through software products, AI, and emerging technologies.
            </p>

          </div>



          {/* Links */}

          <div>

            <h4
              className="
              text-white
              font-semibold
              "
            >
              Company
            </h4>


            <div
              className="
              mt-4
              flex
              flex-col
              gap-3
              text-sm
              text-slate-400
              "
            >

              <Link href="#">
                About Us
              </Link>


              <Link href="#">
                Careers
              </Link>


              <Link href="#">
                Contact
              </Link>


            </div>

          </div>




          {/* Contact */}

          <div>

            <h4
              className="
              text-white
              font-semibold
              "
            >
              Contact
            </h4>


            <p
              className="
              mt-4
              text-sm
              text-slate-400
              "
            >
              Sheger City, Ethiopia
            </p>


            <p
              className="
              text-sm
              text-slate-400
              "
            >
              0961064370
            </p>


            <p
              className="
              text-sm
              text-slate-400
              "
            >
              boruf2026@gmail.com
            </p>


          </div>


        </div>



        <div
          className="
          border-t
          border-white/10
          py-6
          text-center
          text-sm
          text-slate-500
          "
        >

          © {new Date().getFullYear()} BORUF DIGITIZATION.
          All rights reserved.

        </div>


      </Container>


    </footer>

  );
}