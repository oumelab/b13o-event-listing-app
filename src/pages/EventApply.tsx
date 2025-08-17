import { useParams, useNavigate, Link } from "react-router";
import Card from "../components/Card";
import { EVENTS as events } from "../constants";

const EventApply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <>
        <p>URLのイベントが見つかりません</p>
        <Link to="/" className="underline">
          イベント一覧に戻る
        </Link>
      </>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // ここでイベント申し込み処理を行う
    alert("（テスト）確認メールを送信しました!");
    navigate(`/events/${event.id}/confirm`);
  };

  return (
  <div className="max-w-3xl px-5 lg:px-1 mx-auto">
      <Card>
        <Link to="/">
          <p className="text-sky-700 underline text-lg inline"> {">"} イベント一覧</p>
        </Link>
        <h2 className="text-4xl font-bold my-4 text-gray-800">
          イベントに申し込む
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2" htmlFor="email">
              参加者のメールアドレス：
            </label>
            <div className="flex flex-col md:flex-row gap-2">
              <input
                type="email"
                id="email"
                required
                className="border border-gray-300 rounded-xl px-2 py-4 w-full"
              />
              <button className="py-4 w-full md:w-1/3 bg-sky-600 hover:opacity-80 text-white rounded-xl">
                申し込みを確定する
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-4">
            （架空のイベントのため、ダミーのメールアドレスで構いません。）
          </p>
        </form>

        <hr />
        <h2 className="text-2xl font-bold mb-4 text-gray-800">👀 確認事項</h2>
        <ul className="list-disc list-inside">
          <li>イベント名：{event.title}</li>
          <li>開催日時：{event.date}</li>
          <li>開催場所：{event.location}</li>
          <li>
            参加状況：{event.attendees}
            {event.capacity && `/${event.capacity}`}
          </li>
        </ul>
      </Card>
    </div>
    );
};

export default EventApply;