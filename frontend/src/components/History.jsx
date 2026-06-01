const PredictionHistory = () => {

  const history = [

    {
      id: 1,

      prediction_result: {

        predicted_carbon_kg_per_month: 470.24,

        emission_category: "High"
      }
    },

    {
      id: 2,

      prediction_result: {

        predicted_carbon_kg_per_month: 210.12,

        emission_category: "Medium"
      }
    },

    {
      id: 3,

      prediction_result: {

        predicted_carbon_kg_per_month: 92.51,

        emission_category: "Low"
      }
    }
  ];

  return (

    <section className="py-20">

      <div className="container mx-auto px-6">

        <h2 className="text-5xl font-bold text-white mb-12">

          Prediction History

        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {history.map((item) => {

            const prediction =
              item.prediction_result;

            const score =
              Math.max(
                0,
                Math.min(
                  100,
                  Math.round(
                    100 -
                    prediction
                      .predicted_carbon_kg_per_month / 10
                  )
                )
              );

            return (

              <div
                key={item.id}
                className="bg-white/5 border border-white/10 rounded-3xl p-8"
              >

                <div className="flex justify-between items-center mb-6">

                  <span className="text-emerald-400 font-semibold">

                    Sustainability Score

                  </span>

                  <span className="text-white font-bold">

                    {score}/100

                  </span>

                </div>

                <h3 className="text-5xl font-extrabold text-white mb-2">

                  {
                    prediction
                      .predicted_carbon_kg_per_month
                  } kg

                </h3>

                <p className="text-slate-400 mb-6">

                  Carbon Footprint

                </p>

                <div className="inline-block px-5 py-2 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">

                  {
                    prediction
                      .emission_category
                  } Emission

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default PredictionHistory;