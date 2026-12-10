
import cat0 from './assets/pa-ti-bb.gif'
import cat1 from './assets/nose.jpg'
import cat2 from './assets/04094eba4f7161b0231335a03dcce3c5.jpg'
import cat3 from './assets/6b680l.jpg'
import yay from './assets/kitty.gif'
import sadcat from './assets/cat-sad.gif'
import { useState } from 'react';

const Newpage = () => {
    const [title, setTitle] = useState("Will you be my really late valentine?");
    const [yesText, setYesText] = useState("Yes !");
    const [noText, setNoText] = useState("no");
    const [imageSrc, setImageSrc] = useState(cat0);
    const [yesclickCount, setyesClickCount] = useState(0)
    const [noclickCount, setnoClickCount] = useState(0)
    const [clickCount, setClickCount] = useState(0)
    const [showYayMessage, setShowYayMessage] = useState(false)

    const handleYesClick = () => {
        setYesText(yesText + "!");
        setyesClickCount(yesclickCount + 1);
        setClickCount(clickCount + 1);
        if (clickCount < 2) {
            setTitle("I didn't think you were gonna fold this quickly");
            setShowYayMessage(true);
        } else {
            setTitle("YAY !!! I LOVE YOU SO MUCH !!! HAPPY THREE MONTH ANNIVERSARY !!")
        }
        setImageSrc(yay)
        //setImageSrc(cat2); // Change the image when Yes is clicked
    };

    const handleNoClick = () => {
        setnoClickCount(noclickCount + 1);
        setClickCount(clickCount + 1);
        updateImage(clickCount + 1)
        updateText(noclickCount + 1)
        //setNoText(noText + "!");
        //setImageSrc(cat2); // Change the image when No is clicked
    };

    const updateText = (count: number) => {
        if (count === 1) {
            setNoText("r u sure?");
        } else if (count === 2) {
            setNoText("rly sure?");
        } else {
            setNoText("last chance");
        }
    }
    const updateImage = (count: number) => {
        if (count === 1) {
            setImageSrc(cat2);
        } else if (count === 2) {
            setImageSrc(cat3);
        } else if (count === 3) {
            setImageSrc(cat1);
        }
        else {
            setImageSrc(sadcat)
            setTitle(":(")
        }
    };
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            {title}
            {showYayMessage && <h2>YAY !!! I LOVE YOU SO MUCH !!! HAPPY THREE MONTH ANNIVERSARY !!</h2>}
            <div className="flex justify-center py-8">
                <img src={imageSrc} alt="cat" className="max-w-60 h-auto" />
            </div>
            <div className="flex gap-4 mt-4">
                <button
                    className="bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded"
                    style={{ transform: `scale(${1 + noclickCount * 0.1})` }}
                    onClick={handleYesClick}
                >
                    {yesText}
                </button>
                <button
                    className="bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded"
                    style={{ transform: `scale(${1 - noclickCount * 0.1})` }}
                    onClick={handleNoClick}
                >
                    {noText}
                </button>
            </div>
        </div>
    );
}

export default Newpage;