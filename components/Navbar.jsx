export default function Navbar(){
    return (
        <nav>
            <ul>
                <li>
                    <button><img src="/images/Mail.png" className="mail" alt="mail" />Email</button>
                </li>
                <li>
                    <button className="linkedin-btn"><img src="/images/linkedin.png" className="linkedin" alt="linkedin" />Linkedin</button>
                </li>
            </ul>
        </nav>
    )
}