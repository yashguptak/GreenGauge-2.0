import {

  collection,

  getDocs,

  orderBy,

  query,

  where

} from "firebase/firestore";

import {
  db,
  auth
} from "../firebase/firebase";

export const fetchPredictionHistory =
  async () => {

    try {

      const currentUser =
        auth.currentUser;

        if (!currentUser) {

  return [];
}

const q = query(

  collection(
    db,
    "predictions"
  ),

  where(
    "user_id",
    "==",
    currentUser.uid
  ),

  orderBy(
    "timestamp",
    "desc"
  )
);



      const snapshot =
        await getDocs(q);

      const history =
        snapshot.docs.map(
          (doc) => ({

            id: doc.id,

            ...doc.data()
          })
        );

      return history;

    } catch (error) {

      console.error(
        "History fetch error:",
        error
      );

      return [];
    }
};
