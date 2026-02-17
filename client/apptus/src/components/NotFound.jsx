import { useNavigate } from "react-router-dom";
import notfount from "../assets/images/notfount.gif"; 

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen bg-[#0f172a] flex flex-col justify-center items-center overflow-hidden px-6">
      <div className="absolute w-125 h-125 bg-fuchsia-500/20 rounded-full blur-[200px] -top-25 left-1/2 -translate-x-1/2"></div>
      <div className="absolute w-100 h-100 bg-purple-500/20 rounded-full blur-[150px] -bottom-12.5 right-1/4"></div>

      {/* <h1 className="text-[10rem] font-extrabold text-white drop-shadow-lg">404</h1> */}

      <img
        src={notfount}
        alt="not found"
        className="w-64 md:w-96 mb-8"
      />

      <button
        onClick={() => navigate("/")}
        className="px-8 py-3 rounded-lg font-semibold
        bg-linear-to-r from-fuchsia-500 to-purple-600
        hover:from-purple-600 hover:to-fuchsia-500
        text-white transition-all duration-500"
      >
        Go Back Home
      </button>
    </section>
  );
}
