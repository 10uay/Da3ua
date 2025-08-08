import { FaStar } from "react-icons/fa";
import { IoPersonCircleOutline } from "react-icons/io5";

export interface IComment {
  comment: string;
  username: string;
  position: string;
}

export default function Comment({ comment, username, position }: IComment) {
  return (
    <div className="py-10 sm:px-9 px-3 bg-background rounded-global-value sm:max-w-[400px] max-w-[300px] mx-auto
                    flex flex-col gap-4 justify-center items-start">

      {/* STARS */}
      <div className="flex gap-1 justify-start items-center">
        {Array(5).fill(0).map((_, index) => (
          <FaStar key={index} className="dark:text-main-color text-secondary-color" />
        ))}
      </div>

      {/* COMMENT */}
      <p className="dark:text-[#A0A0A0] text-gray-700 leading-7 mb-2">
        {comment}
      </p>

      {/* LINE */}
      <hr className="py-0 w-full" />

      {/* USER */}
      <div className="flex gap-2 justify-center items-center">
        <IoPersonCircleOutline className="text-5xl" />

        <div className="capitalize">
          <h4 className="text-lg dark:text-gray-200 text-gray-700">{username}</h4>
          <span className="text-[#A0A0A0]">{position}</span>
        </div>

      </div>
    </div>
  )
}
