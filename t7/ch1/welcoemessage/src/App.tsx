// src/App.tsx

// 作成したコンポーネントをインポート
import WelcomeMessage from "./components/WelcomeMessage";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <>
      <WelcomeMessage />

      {/* UserProfileコンポーネントを2回再利用 */}
      <UserProfile />
      <UserProfile />
    </>
  );
}

export default App;
