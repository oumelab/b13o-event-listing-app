import { useParams, Link } from "react-router";
import { EVENTS as events } from "../constants";
import Card from "../components/Card";
import DEFAULT_IMG from "../assets/default.jpg";
import { CalendarDays, MapPin, Users } from "lucide-react";

console.log("url", import.meta.env.BASE_URL);

const EventDetail = () => {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <>
        <p>URLのイベントが見つかりません</p>
        <Link to="/">イベント一覧に戻る</Link>
      </>
    );
  }

  return (  
  <div className="flex flex-col-reverse lg:flex-row gap-8 max-w-5xl px-5 lg:px-1 mx-auto">
      <Card>
        <h2 className="text-4xl font-bold mb-4 text-gray-800">{event.title}</h2>
        <p className="whitespace-pre-wrap">{event.description}</p>
        <p className="rounded-lg aspect-[3 / 4] w-full h-auto">
        <img
          src={event.imageUrl || DEFAULT_IMG}
          alt={event.title}
          className="object-cover w-full h-full rounded-lg"
        />
        </p>
      </Card>
      <div className="">
        <Card>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            イベントの詳細
          </h2>
          <div className="flex flex-wrap gap-4 text-base">
            <div className="flex items-center">
              <CalendarDays className="w-4 h-4 mr-2 text-blue-500" />
              <span>{event.date}〜</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-green-500" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2 text-purple-500" />
              <span>
                {event.attendees}
                {event.capacity && `/${event.capacity}`}
                人参加予定
              </span>
            </div>
          </div>

          <Link to={`/events/${event.id}/apply`} className="block">
            <button
              // onClick={() => navigate(`/events/${event.id}/apply`)}
              className="py-4 w-full bg-sky-600 hover:opacity-80 text-white rounded-xl"
            >
              申し込む
            </button>
          </Link>
        </Card>
      </div>
    </div>
    );
};

export default EventDetail;