import { useState } from "react";

function Calculator() {
  // ================================== State define ===================================================================
  const [input, setInput] = useState("");

  const pressBtn = (value) => {
    setInput((prev) => prev + value);
  };

  // ========================================== for calculation =============================================
  const calulate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput(Error);
    }
  };

  //=============================================== delete number ==================================================

  const clearBtn = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  //=============================================== Ui =======================================================================

  return (
    <div className="min-h-screen bg-radial from-violet-600 to-black text-white flex justify-center items-center px-4">
      <div className="w-full max-w-md">
        {/* ====================================== Heading ================================================================= */}

        <h1 className="text-3xl md:text-4xl text-center font-bold mb-6">
          Calculator
        </h1>

        {/* =================================== inner Section ==================================================== */}

        <div className="bg-white/10 rounded-xl border border-white/10 p-3">
          {/* ====================================== Screen ======================================================== */}

          <p className="text-end text-white h-20 flex items-end justify-end px-3 text-3xl md:text-4xl font-semibold o">
            {input || "0"}
          </p>

          {/* ========================================= Button ======================================================================== */}

          <div className="grid grid-cols-4 gap-2 mt-4">
            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition col-span-2"
              onClick={clearBtn}
            >
              C
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => setInput("")}
            >
              CE
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("*")}
            >
              X
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("9")}
            >
              9
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("8")}
            >
              8
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("7")}
            >
              7
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("-")}
            >
              -
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("6")}
            >
              6
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("5")}
            >
              5
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("4")}
            >
              4
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("+")}
            >
              +
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("3")}
            >
              3
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("2")}
            >
              2
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("1")}
            >
              1
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("/")}
            >
              /
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("0")}
            >
              0
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn(".")}
            >
              .
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={() => pressBtn("%")}
            >
              %
            </button>

            <button
              className="border border-white/10 h-16 md:h-20 text-xl md:text-2xl font-semibold hover:bg-white/20 transition"
              onClick={calulate}
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calculator;