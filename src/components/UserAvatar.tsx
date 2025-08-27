import { useAppDispatch, useAppSelector } from "../redux/store";
import { profileActions } from "../redux/profileSlice";

export default function UserAvatar() {
    const { avatar, name } = useAppSelector(s => s.profile);
    const dispatch = useAppDispatch();

    const onChange = () => {
        const url = prompt("Enter new avatar url");
        if (url) dispatch(profileActions.setAvatar(url));
    };

    return (
        <div>
            <img
                src={avatar}
                alt={name}
                className="user-avatar"
                onClick={onChange}
            />
        </div>
    );
}
