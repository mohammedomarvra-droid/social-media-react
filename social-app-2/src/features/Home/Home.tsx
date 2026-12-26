
import { useState } from "react";
import RegisterCom from "../auth/Register/RegisterCom";
import LoginCom from "../auth/login/LoginCom";
import { Link } from "react-router-dom";

type AuthMode = "login" | "register";

export default function Home() {
  const [auth, setAuth] = useState<AuthMode>("login");

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-6xl mx-auto min-h-[85vh] flex flex-wrap items-center justify-between gap-8">

        <div className="w-full lg:w-[48%]">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#00298d]">
            Route Posts
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-medium leading-snug text-slate-800">
            Connect with friends and the world around you on Route Posts.
          </p>

          <div className="border my-8 shadow-sm bg-white rounded-2xl p-5 border-slate-200">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#00298d]">
              About Route Academy
            </p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              Leading IT Training Center Since 2012
            </p>
            <p className="mt-2 text-sx text-slate-600 leading-relaxed ">
              Route Academy is the premier IT training center in Egypt, established in 2012. We
              specialize in delivering high-quality training courses in programming, web
              development, and application development.
            </p>
            <div className="stats-grid">
              <div className="stat-card">
                <span>2012</span>
                <p>Founded</p>
              </div>
              <div className="stat-card">
                <span>40K+</span>
                <p>Graduates</p>
              </div>
              <div className="stat-card">
                <span>50+</span>
                <p>Partner Companies</p>
              </div>
              <div className="stat-card stat-card-wide">
                <span>5</span>
                <p>Branches</p>
              </div>
              <div className="stat-card stat-card-wide">
                <span>20</span>
                <p>Diplomas Available</p>
              </div>
            </div>
          </div>
        </div>


        <div className="w-full lg:w-[46%] bg-white border border-slate-200 rounded-2xl shadow-md p-6">

          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setAuth("login")}
              className={`py-2.5 rounded-lg font-semibold transition ${auth === "login"
                ? "bg-[#00298d] text-white shadow-sm"
                : "text-slate-700 hover:bg-white/60"
                }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => setAuth("register")}
              className={`py-2.5 rounded-lg font-semibold transition ${auth === "register"
                ? "bg-[#00298d] text-white shadow-sm"
                : "text-slate-700 hover:bg-white/60"
                }`}
            >
              Register
            </button>
          </div>


          <div>{auth === "login" ? <LoginCom /> : <RegisterCom />}</div>

          {auth === "login" && (
            <div className="mt-4 flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" className="h-4 w-4 accent-[#00298d]" />
                Remember me
              </label>

              <Link to="/change-password" className="text-sm font-semibold text-[#00298d] hover:underline">
                Change password
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}