import UserAvatar from "./UserAvatar";
import {useAppDispatch, useAppSelector} from "../redux/store";
import {profileActions} from "../redux/profileSlice";

export default function UserStats() {
    const {name, followers, subscribers} = useAppSelector(s => s.profile);
    const dispatch = useAppDispatch();

    const change = (type: "followers" | "subscribers", num: number) =>
        dispatch(profileActions.changeStat({type, num}));

    return (
        <div className="user-stats">
            <UserAvatar/>
            <p
                className="user-name"
                title="Press to change name"
                onClick={() => {
                    const n = prompt("Enter new nickname");
                    if (n) dispatch(profileActions.setName(n));
                }}
            >
                {name}
            </p>

            <div className="stats">
                <div
                    className="stat-item"
                    title="Left-click: +1, Right-click: −1"
                    onClick={() => change("followers", +1)}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        change("followers", -1);
                    }}
                >
                    Followers: {followers}
                </div>

                <div
                    className="stat-item"
                    title="Left-click: +1, Right-click: −1"
                    onClick={() => change("subscribers", +1)}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        change("subscribers", -1);
                    }}
                >
                    Subscribers: {subscribers}
                </div>
            </div>
        </div>
    );
}
