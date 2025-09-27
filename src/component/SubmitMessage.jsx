// import { useUserProgress } from "../store/userProgressContext";
// export default function SubmitMessage() {
//   const { showSubmitMessage, setShowSubmitMessage } = useUserProgress();
//   if (showSubmitMessage)
//     return (
//       <div className="form">
//         <h1>Perfect</h1>
//         <p>data has been submitted</p>
//         <button onClick={() => setShowSubmitMessage(false)}>Close</button>
//       </div>
//     );
// }
// import "./submit-message.css";
import { useUserProgress } from "../store/userProgressContext"; 

export default function SubmitMessage() {
  const { showSubmitMessage, setShowSubmitMessage } = useUserProgress();

  if (!showSubmitMessage) return null;

  return (
    <div className="submit-overlay" role="dialog" aria-modal="true">
      <div className="submit-card">
        <div>
          <h1>Perfect ✔</h1>
          <p>
        Your data has been sent successfully. We've processed your order and will ship it soon. Thank you for choosing our site! If you'd like to check your order status, please contact us or check back.
          </p>
        </div>

        <div className="submit-actions">
        
          {/* <button
            className="btn-ghost"
            onClick={() => {
              setShowSubmitMessage(false);
            }}
          >
            لاحقاً
          </button> */}

          <button
            onClick={() => {
              setShowSubmitMessage(false);
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}