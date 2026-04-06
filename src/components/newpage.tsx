import { Button } from "./ui/button";
import { Link } from 'react-router-dom'
const Rachael = () => {
    return (
        <>
            <Link to="/newpage">
                <Button variant="ghost" size="icon" className="h-8 w-8 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-background dark:hover:bg-background focus-visible:bg-transparent"></Button>
            </Link>
        </>
    )
}

export default Rachael