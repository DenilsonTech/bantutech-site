import { contacts, menus } from "@/utils";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#F6F6F6] my-8 px-8 md:px-20 py-12 border-t border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between gap-12 md:gap-20 max-w-6xl mx-auto">
        <div className="flex flex-col gap-6 md:w-[30%]">
          <Image
            alt="Logo Image"
            src={"/assets/images/logo.png"}
            width={200}
            height={200}
          />
        </div>
        <div className="flex flex-col md:flex-row flex-1 justify-between gap-10 md:gap-20">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Links rápidos
            </p>
            <ul className="flex flex-col gap-2 text-gray-600 text-sm">
              {menus.map((m) => (
                <Link
                  key={m.label}
                  href={m.href}
                  className="hover:text-[var(--main-color)] transition"
                >
                  {m.label}
                </Link>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Contactos
            </p>
            <ul className="flex flex-col gap-2 text-gray-600 text-sm">
              {contacts.map((m) => (
                <li key={m.id} className="flex items-start">
                  {m.icon && <span>{m.icon}</span>}
                  <span>
                    {m.label && `${m.label}: `} {m.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
        <span>@2025 Dondza. Todos os direitos reservados.</span>
        <span>Desenvolvido pela IkarusTech, Lda</span>
      </div>
    </footer>
  );
};

export default Footer;
