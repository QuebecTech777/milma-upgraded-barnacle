import { Briefcase, Award, Quote } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="flex flex-col min-h-screen py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Leadership Messages</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Words of vision and guidance from the board members and executives guiding the union.</p>
        </div>

        <div className="space-y-16">
          {/* Managing Director Message */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 relative overflow-hidden">
            <Quote className="absolute top-8 right-8 w-32 h-32 text-slate-200/50 -rotate-12" />
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
              <div className="w-40 h-40 bg-slate-200 rounded-full shrink-0 border-4 border-white shadow-md mx-auto md:mx-0 flex items-center justify-center">
                <Briefcase className="w-12 h-12 text-slate-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Dr. R. K. Sharma</h2>
                <p className="text-blue-600 font-semibold mb-6">Managing Director</p>
                <div className="prose prose-slate text-slate-600">
                  <p>
                    "Our mission has always been to ensure the prosperity of our dairy farmers while delivering uncompromised quality to our consumers. We are embracing digital transformation to bring more transparency and efficiency to every aspect of our operations."
                  </p>
                  <p>
                    "With the launch of our new digital portals, we are bridging the gap between our farmers, our processing units, and the end consumer. It is a new era of connectivity and growth for the entire union, and we invite everyone to be a part of this journey."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chairman Message */}
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-lg shadow-slate-200/50 relative overflow-hidden">
            <Quote className="absolute top-8 right-8 w-32 h-32 text-slate-50 -rotate-12" />
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
              <div className="w-40 h-40 bg-slate-200 rounded-full shrink-0 border-4 border-white shadow-md mx-auto md:mx-0 flex items-center justify-center">
                <Award className="w-12 h-12 text-slate-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Shri. K. P. Nambiar</h2>
                <p className="text-emerald-600 font-semibold mb-6">Chairman, Board of Directors</p>
                <div className="prose prose-slate text-slate-600">
                  <p>
                    "For over four decades, our cooperative has stood as a pillar of rural economic empowerment. We owe our success entirely to the millions of dedicated milk producers who wake up every morning to contribute to our network."
                  </p>
                  <p>
                    "As we expand our processing capacities and introduce state-of-the-art technologies, we remain grounded in our foundational principles: fair prices to the farmer, and quality products to the consumer. The future is bright."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
