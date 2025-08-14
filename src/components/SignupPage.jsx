
const SignupPage = () => {
    return (
        <div className="signup-container">
            {/* Left Section */}
            <div className="signup-left">
                <div className="logo"></div>
                <p className="tagline">
                    Say hello to global food and beverage producers and suppliers, all in one place
                </p>
            </div>

            {/* Right Section */}
            <div className="signup-right">
                <h2>Let’s get started<br />with a few simple steps</h2>

                <div className="signup-form-container">
                    <form className="signup-form">
                        <div className="input-fields">
                            <label>Email</label>
                            <input type="email" />
                        </div>

                        <div className="input-fields">
                            <label>FullName</label>
                            <input type="text" />
                        </div>

                        <div className="input-fields">
                            <label>Password</label>
                            <input type="password" />
                        </div>

                        <button type="submit" className="signup">Sign up</button>

                    </form>
                </div>
                <div className="terms-container">
                    <p className="terms">
                        By signing up, you agree to our <span>Terms of Service</span>.<br />
                        Already have an account? <a href="#">Log in</a>
                    </p>
                </div>

            </div>
        </div >
    )
}

export default SignupPage