// src/components/UserProfile.tsx

// 1. Propsの型を定義
type UserProfileProps = {
  name: string;
  hobby: string;
  // bioは任意（オプショナル）
  bio?: string;
};

// 2. 分割代入でPropsを受け取る
function UserProfile({ name, hobby, bio }: UserProfileProps) {
  return (
    // classNameは後で削除する
    <div>
      {/* ハードコードされていた部分をPropsに置き換え */}
      <p>名前: {name}</p>
      <p>趣味: {hobby}</p>

      {/* 3. bioが存在する場合のみ、自己紹介を表示（条件付きレンダリング） */}
      {bio && <p>自己紹介: {bio}</p>}

      <hr />
    </div>
  );
}

export default UserProfile;
