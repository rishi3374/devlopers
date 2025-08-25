import React from 'react';
import { Github, Linkedin, Globe, MapPin, Users } from 'lucide-react';
import { User } from '../../types';

interface DeveloperCardProps {
  developer: User;
  onFollow?: (userId: string) => void;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ developer, onFollow }) => {
  const [isFollowing, setIsFollowing] = React.useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    onFollow?.(developer._id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={developer.avatar || `https://ui-avatars.com/api/?name=${developer.fullName}&background=3b82f6&color=fff`}
            alt={developer.fullName}
            className="h-16 w-16 rounded-full"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{developer.fullName}</h3>
            <p className="text-gray-600">@{developer.username}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{developer.followers.length} followers</span>
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={handleFollow}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isFollowing
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      </div>

      {developer.bio && (
        <p className="text-gray-700 mb-4 line-clamp-3">{developer.bio}</p>
      )}

      {/* Skills */}
      {developer.skills.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {developer.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
              >
                {skill}
              </span>
            ))}
            {developer.skills.length > 6 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                +{developer.skills.length - 6} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Social Links */}
      <div className="flex items-center space-x-4">
        {developer.githubUrl && (
          <a
            href={developer.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>
        )}
        {developer.linkedinUrl && (
          <a
            href={developer.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        )}
        {developer.portfolioUrl && (
          <a
            href={developer.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Globe className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
};