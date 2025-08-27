import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import {fetchRequest} from "../redux/contentSlice.ts";

const Content = () => {
    const {quotes,text} = useAppSelector(state => state.quote)
    const dispatch = useAppDispatch();
    return (
        <div className={'content'}>
            <button onClick={() => dispatch(fetchRequest())}>Press to say bullshit!

            </button>
            {text && <p>{text}</p>}
            {quotes.map((q, i) => (
                <h3 className={'bullshit'} key={i}>{q}</h3>
            ))}
        </div>
    );
}
export default Content;