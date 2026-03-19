'use client';

import { useState } from 'react';
import { Linkedin, X } from 'lucide-react';

interface TeamMember {
  name: string;
  linkedinUrl: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Manas Singh',
    linkedinUrl: 'https://www.linkedin.com/in/manas0000singh/',
    image: 'https://media.licdn.com/dms/image/v2/C5603AQEQ3gFLs5XAYA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1567891234?e=1234567890&v=beta&t=ABC123',
  },
  {
    name: 'Arnav Verma',
    linkedinUrl: 'https://www.linkedin.com/in/arnav-verma-613473232/',
    image: 'https://media.licdn.com/dms/image/v2/D5603AQF1z9S7cN_BZA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1634567890?e=1234567890&v=beta&t=XYZ789',
  },
  {
    name: 'Kartik Sachan',
    linkedinUrl: 'https://www.linkedin.com/in/kartik-sachan-76631a315/',
    image: 'https://media.licdn.com/dms/image/v2/C4603AQGXabc123_DEf/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1589234567?e=1234567890&v=beta&t=DEF456',
  },
];

export function ViewTeam() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Team Button - Fixed at bottom right */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40 hover:scale-110 border-2 border-accent/30"
        title="View Team"
      >
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 19H9a6 6 0 016-6h0a6 6 0 016 6v1" />
        </svg>
      </button>

      {/* Team Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="relative bg-background border border-border rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border bg-card/50 backdrop-blur">
              <h2 className="text-2xl font-bold gradient-text">MARK-1 TEAM</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Team Members Grid */}
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                  <div
                    key={member.name}
                    className="glassmorphic-glow p-6 flex flex-col items-center text-center space-y-4"
                  >
                    {/* Name */}
                    <h3 className="text-lg font-bold text-foreground">{member.name}</h3>

                    {/* LinkedIn Button */}
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:opacity-90 transition-opacity font-semibold text-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      LinkedIn Profile
                    </a>
                  </div>
                ))}
              </div>

              {/* Team Tagline */}
              <div className="pt-6 border-t border-border text-center">
                <p className="text-lg font-bold gradient-text mb-2">Ready to Conquer</p>
                <p className="text-sm text-muted-foreground">Building the future of electric mobility</p>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border bg-card/50 backdrop-blur text-center text-xs text-muted-foreground">
              Team Mark-1 @ IIM Rohtak
            </div>
          </div>
        </div>
      )}
    </>
  );
}
