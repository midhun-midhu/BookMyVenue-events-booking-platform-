import Navbar from "../components/Navbar";
import Footer from "../components/footer";

function AboutPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* ================================================= */}
                {/* ABOUT HERO */}
                {/* ================================================= */}

                <section className="bg-gray-950">
                    <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-6 lg:px-8 lg:py-20">

                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">
                            About BookMyVenue
                        </p>

                        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                            Find. Book.{" "}
                            <span className="text-yellow-400">
                                Celebrate.
                            </span>
                        </h1>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                            Find & book the perfect space near you.
                        </p>

                    </div>
                </section>


                {/* ================================================= */}
                {/* WHAT IS BOOKMYVENUE */}
                {/* ================================================= */}

                <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">

                    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                            What is BookMyVenue?
                        </p>

                        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                            A location-based venue discovery and booking platform.
                        </h2>

                        <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
                            Easily find and book the perfect nearby spaces
                            for birthdays, professional meetups, and local
                            events.
                        </p>

                        {/* Venue categories */}

                        <div className="mt-8 flex flex-wrap gap-3">

                            {[
                                "Birthday Halls",
                                "Cafes",
                                "Hotels",
                                "Resorts",
                                "Auditoriums",
                                "Meetup Spaces",
                                "Malls",
                                "Venue Halls",
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600"
                                >
                                    {item}
                                </span>
                            ))}

                        </div>

                    </div>

                </section>


                {/* ================================================= */}
                {/* THE PROBLEM WE'RE SOLVING */}
                {/* ================================================= */}

                <section className="border-y border-gray-200 bg-white">

                    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">

                        <div className="text-center">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                The Problem
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                                The Problem We're Solving
                            </h2>

                            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                                Finding and managing local venues can still
                                be complicated for both customers and venue
                                owners.
                            </p>

                        </div>


                        <div className="mt-10 grid gap-5 sm:grid-cols-2">

                            {[
                                {
                                    number: "01",
                                    title: "No Central Platform",
                                    text: "Venue discovery is scattered across WhatsApp, Instagram pages and Google searches.",
                                },
                                {
                                    number: "02",
                                    title: "No Easy Booking",
                                    text: "There is no standardized way to check availability for local event spaces.",
                                },
                                {
                                    number: "03",
                                    title: "Community Needs Unmet",
                                    text: "Birthday halls and meetup spaces have limited digital presence.",
                                },
                                {
                                    number: "04",
                                    title: "Venue Owners Struggle",
                                    text: "Small owners lack tools to manage inquiries and bookings online.",
                                },
                            ].map((item) => (
                                <div
                                    key={item.number}
                                    className="rounded-2xl border-l-4 border-yellow-400 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-center justify-between">

                                        <span className="text-xs font-extrabold tracking-wider text-yellow-500">
                                            {item.number}
                                        </span>

                                    </div>

                                    <h3 className="mt-4 text-xl font-bold text-gray-950">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-gray-500">
                                        {item.text}
                                    </p>

                                </div>
                            ))}

                        </div>

                    </div>

                </section>


                {/* ================================================= */}
                {/* OUR SOLUTION */}
                {/* ================================================= */}

                <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">

                    <div className="text-center">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                            Our Solution
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                            Our Solution
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                            BookMyVenue bridges the gap between people
                            seeking local venues and the venues themselves —
                            simply, smartly, and openly.
                        </p>

                    </div>


                    <div className="mt-10 grid gap-5 md:grid-cols-2">

                        {[
                            {
                                number: "01",
                                title: "Location-Based Discovery",
                                text: "Users can find nearby venues instantly through location-based discovery.",
                            },
                            {
                                number: "02",
                                title: "Simple Booking Flow",
                                text: "Browse, view details, check real-time availability, and confirm your booking.",
                            },
                            {
                                number: "03",
                                title: "Smart Filtering",
                                text: "Find exactly what you need by filtering by venue type, capacity, price range, and date.",
                            },
                            {
                                number: "04",
                                title: "Venue Listings",
                                text: "Venue owners get dedicated listings to showcase photos, amenities, and pricing.",
                            },
                        ].map((item) => (
                            <div
                                key={item.number}
                                className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >

                                <div className="flex items-center justify-between">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-sm font-extrabold text-yellow-600">
                                        {item.number}
                                    </div>

                                </div>

                                <h3 className="mt-6 text-xl font-bold text-gray-950">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-500">
                                    {item.text}
                                </p>

                            </div>
                        ))}

                    </div>

                </section>


                {/* ================================================= */}
                {/* VISION & MISSION */}
                {/* ================================================= */}

                <section className="bg-gray-950">

                    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">

                        <div className="text-center">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Vision & Mission
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                Vision & Mission
                            </h2>

                        </div>


                        <div className="mt-10 grid gap-6 md:grid-cols-2">

                            {/* Vision */}

                            <div className="rounded-3xl bg-yellow-400 p-7 sm:p-9">

                                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gray-700">
                                    Vision
                                </p>

                                <h3 className="mt-4 text-2xl font-extrabold leading-tight text-gray-950 sm:text-3xl">
                                    To become Kerala's most trusted and
                                    accessible venue booking platform.
                                </h3>

                                <p className="mt-5 text-sm leading-7 text-gray-800">
                                    Empowering communities to gather,
                                    celebrate, and connect without friction.
                                </p>

                            </div>


                            {/* Mission */}

                            <div className="rounded-3xl border border-gray-700 bg-white/5 p-7 sm:p-9">

                                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-yellow-400">
                                    Mission
                                </p>

                                <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                                    Building an open, community-driven
                                    platform for everyone.
                                </h3>

                                <p className="mt-5 text-sm leading-7 text-gray-400">
                                    Simplifying space discovery for everyone,
                                    from the smallest neighborhood birthday
                                    hall to major city venues.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default AboutPage;