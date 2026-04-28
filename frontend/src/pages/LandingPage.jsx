import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Card className="rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.2)]">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">
                Campus club experience
              </p>
              <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900">
                CampusLink — your campus club dashboard
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Discover clubs, receive announcements instantly, and manage your
                membership with a clean, easy-to-use UI.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/login">
                  <Button variant="default" size="lg">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant="secondary" size="lg">
                    Signup
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-slate-100 p-8 shadow-inner">
              <div className="space-y-5">
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Better club notifications
                  </h2>
                  <p className="mt-3 text-slate-600">
                    See club updates directly from your dashboard and never miss
                    an announcement.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                      Fast access
                    </p>
                    <p className="mt-3 text-slate-700">
                      Jump into clubs and events with one smooth navigation
                      flow.
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white p-5 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                      Modern dashboard
                    </p>
                    <p className="mt-3 text-slate-700">
                      A polished UI designed for student communities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-slate-900">Clubs</h2>
            <p className="mt-4 text-slate-600 leading-7">
              Explore SITAICS and RRU Core Club domains with curated activities
              and study groups.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-slate-900">Events</h2>
            <p className="mt-4 text-slate-600 leading-7">
              Register for workshops, competitions, and cultural sessions across
              the campus.
            </p>
          </article>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
