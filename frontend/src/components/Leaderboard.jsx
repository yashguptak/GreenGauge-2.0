import {

  useEffect,

  useState

} from "react";

import {

  collection,

  getDocs

} from "firebase/firestore";

import { db }
from "../firebase/firebase";

const Leaderboard = () => {

  const [leaders,
    setLeaders] =
      useState([]);

  // =====================================

  const fetchLeaderboard =
    async () => {

      try {

        const snapshot =
          await getDocs(

            collection(
              db,
              "predictions"
            )
          );

        const data =
          snapshot.docs.map(
            (doc) => {

              const prediction =
                doc.data()
                  ?.prediction_result;

              const carbon =
                prediction
                  ?.predicted_carbon_kg_per_month || 0;

              const score =
                Math.max(

                  0,

                  Math.min(

                    100,

                    Math.round(
                      100 - carbon / 10
                    )
                  )
                );

              return {

                id: doc.id,

                user:
                  doc.data()
                    ?.user_id || "Anonymous",

                carbon,

                score
              };
            }
          );

        // =====================================

        const sorted =
          data.sort(

            (a, b) =>
              b.score - a.score
          );

        setLeaders(sorted);

      } catch (error) {

        console.error(error);
      }
    };

  useEffect(() => {

    fetchLeaderboard();

  }, []);

  return (

    <section className="py-20">

      <div className="container mx-auto px-6">

        <div className="glass-card p-8">

          <h2 className="text-3xl font-bold text-white mb-8">

            Sustainability Leaderboard

          </h2>

          <div className="space-y-4">

            {
              leaders.map(

                (user, index) => (

                  <div
                    key={user.id}
                    className="flex justify-between items-center bg-white/5 rounded-2xl p-5 border border-white/10"
                  >

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl">

                        {

                          index === 0
                            ? "🥇"

                            : index === 1
                            ? "🥈"

                            : index === 2
                            ? "🥉"

                            : index + 1
                        }

                      </div>

                      <div>

                        <h3 className="text-white font-bold">

                          {user.user.split("@")[0]}

                        </h3>

                        <p className="text-slate-400 text-sm">

                          {user.carbon} kg CO₂/month

                        </p>

                      </div>

                    </div>

                    <div className="text-right">

                      <h3 className="text-2xl font-bold text-emerald-400">

                        {user.score}

                      </h3>

                      <p className="text-slate-500 text-sm">

                        Sustainability Score

                      </p>

                    </div>

                  </div>
                )
              )
            }

          </div>

        </div>

      </div>

    </section>
  );
};

export default Leaderboard;