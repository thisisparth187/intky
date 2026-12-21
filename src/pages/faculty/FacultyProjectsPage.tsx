import { CheckCircle2, GraduationCap } from 'lucide-react';
import { useMemo } from 'react';
import { Badge } from '../../components/common/Badge';
import { getMentorshipStatusTone } from '../../utils/badgeTones';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';
import {
  matchFacultyToProject,
  matchIndustryMentorsToProject,
} from '../../utils/mentorMatching';

export function FacultyProjectsPage() {
  const { state, activeFaculty, requestOrOfferMentorship } = useDemo();

  const companyMap = useMemo(
    () => new Map(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );

  const myRequestMap = useMemo(
    () =>
      new Map(
        state.mentorshipRequests
          .filter((mr) => mr.facultyId === activeFaculty.id)
          .map((mr) => [mr.projectId, mr])
      ),
    [state.mentorshipRequests, activeFaculty.id]
  );

  const ranked = useMemo(() => {
    return state.projects
      .map((project) => ({
        project,
        company: companyMap.get(project.companyId),
        facultyMatch: matchFacultyToProject([activeFaculty], project)[0],
        industryMatch: matchIndustryMentorsToProject(
          state.industryMentors,
          state.companies,
          project
        )[0],
        existingReq: myRequestMap.get(project.id),
      }))
      .sort(
        (a, b) =>
          b.facultyMatch.compatibilityScore - a.facultyMatch.compatibilityScore
      );
  }, [
    state.projects,
    state.industryMentors,
    state.companies,
    companyMap,
    activeFaculty,
    myRequestMap,
  ]);

  return (
    <WorkspaceLayout role="faculty">
      <div className="space-y-6">
        <div>
          <Badge tone="lavender">Deterministic Expertise Matching</Badge>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
            Discover Projects for Mentorship
          </h1>
          <p className="text-sm text-[#77717D] mt-1">
            Projects ranked by overlap with {activeFaculty.name}'s expertise and paired industry mentors.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ranked.map(
            ({ project, company, facultyMatch, industryMatch, existingReq }) => (
              <div
                key={project.id}
                className="card-surface rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-[#77717D]">
                        {company?.name} · {project.domain}
                      </p>
                      <h2 className="font-display text-lg font-semibold text-[#18151C] mt-1">
                        {project.title}
                      </h2>
                    </div>
                    <Badge tone="pink">
                      {facultyMatch.compatibilityScore}% Expertise Match
                    </Badge>
                  </div>

                  <p className="text-xs text-[#5B5561] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.requiredSkills.map((req) => (
                      <span
                        key={req.skillName}
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                          facultyMatch.matchedSkills.includes(req.skillName)
                            ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B] font-medium'
                            : 'bg-[#FAF8FA] border-[#EEE9EF] text-[#5B5561]'
                        }`}
                      >
                        {req.skillName}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-[#77717D]">
                    {facultyMatch.explanation}
                  </p>

                  {industryMatch && (
                    <div className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] px-3 py-2 text-xs text-[#5B5561]">
                      <span className="font-medium text-[#18151C]">
                        Paired Industry Mentor:
                      </span>{' '}
                      {industryMatch.name} ({industryMatch.subtitle})
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#EEE9EF]">
                  <div>
                    {existingReq ? (
                      <Badge tone={getMentorshipStatusTone(existingReq.status)}>
                        Status: {existingReq.status}
                      </Badge>
                    ) : (
                      <Badge tone="neutral">Open for Faculty Mentor</Badge>
                    )}
                  </div>

                  {existingReq?.status === 'Accepted' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Mentoring
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        requestOrOfferMentorship(
                          project.id,
                          activeFaculty.id,
                          `Mentoring on ${facultyMatch.matchedSkills.join(', ') || project.domain}.`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-4 py-2 text-xs font-medium pill-shadow cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      {existingReq ? 'Accept Request' : 'Offer Mentorship'}
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
