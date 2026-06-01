const SignupForm = () => {

  return (

    <div className="min-h-screen flex items-center justify-center">

      <div className="bg-white/5 p-10 rounded-3xl w-full max-w-md">

        <h1 className="text-4xl text-white font-bold mb-8">

          Signup

        </h1>

        <input

          type="email"

          placeholder="Email"

          className="w-full p-4 rounded-xl mb-4 bg-black/20 text-white"
        />

        <input

          type="password"

          placeholder="Password"

          className="w-full p-4 rounded-xl mb-6 bg-black/20 text-white"
        />

        <button className="w-full bg-emerald-500 py-4 rounded-xl font-bold">

          Create Account

        </button>

      </div>

    </div>
  );
};

export default SignupForm;