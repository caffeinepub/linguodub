import type { Job } from "@/backend";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListJobs } from "@/hooks/useQueries";
import { useGetJob } from "@/hooks/useQueries";
import { Clock, Download, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { LANGUAGES, StatusBadge } from "./TranslationTool";

function JobRow({ job, index }: { job: Job; index: number }) {
  const isActive = job.status === "pending" || job.status === "processing";
  const { data: polledJob } = useGetJob(isActive ? job.id : null);
  const currentJob = polledJob ?? job;

  const lang = LANGUAGES.find((l) => l.code === currentJob.targetLanguage);

  const handleDownload = () => {
    toast.success(
      "Translation complete! In production, the translated file would download here.",
    );
  };

  return (
    <tr
      className="border-b border-[#F3F4F6] hover:bg-[#F9FAFB] transition-colors"
      data-ocid={`jobs.item.${index}`}
    >
      <td className="py-3 px-4 text-[13px] font-mono text-[#6B7280] max-w-[140px] truncate">
        {currentJob.id.slice(0, 12)}...
      </td>
      <td className="py-3 px-4">
        <span className="text-[13px] text-[#374151]">
          {lang ? `${lang.flag} ${lang.label}` : currentJob.targetLanguage}
        </span>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={currentJob.status} />
      </td>
      <td className="py-3 px-4 text-[12px] text-[#9CA3AF]">
        {new Date(Number(currentJob.createdAt) / 1_000_000).toLocaleString()}
      </td>
      <td className="py-3 px-4">
        {currentJob.status === "completed" ? (
          <Button
            size="sm"
            className="h-7 text-[12px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg px-3"
            onClick={handleDownload}
            data-ocid={`jobs.delete_button.${index}`}
          >
            <Download className="w-3.5 h-3.5 mr-1" />
            Download
          </Button>
        ) : currentJob.status === "pending" ||
          currentJob.status === "processing" ? (
          <span className="flex items-center gap-1 text-[12px] text-[#9CA3AF]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Processing...
          </span>
        ) : null}
      </td>
    </tr>
  );
}

export function JobsHistory() {
  const { data: jobs, isLoading } = useListJobs();

  return (
    <section className="py-16 bg-[#F9FAFB]" id="jobs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-[24px] font-display font-bold text-[#111827]">
              Translation History
            </h2>
            <p className="text-[15px] text-[#6B7280] mt-1">
              Your recent translation jobs
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#EAF2FF] flex items-center justify-center">
            <Clock className="w-5 h-5 text-[#2563EB]" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs">
          {isLoading ? (
            <div className="p-6 space-y-3" data-ocid="jobs.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full rounded-xl" />
              ))}
            </div>
          ) : !jobs || jobs.length === 0 ? (
            <div className="py-16 text-center" data-ocid="jobs.empty_state">
              <div className="w-16 h-16 rounded-full bg-[#F3F4F6] mx-auto flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-[#D1D5DB]" />
              </div>
              <p className="text-[15px] font-semibold text-[#374151]">
                No translations yet
              </p>
              <p className="text-[13px] text-[#9CA3AF] mt-1">
                Upload a video and translate it to get started
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" data-ocid="jobs.table">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                    <th className="text-left py-3 px-4 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide">
                      Job ID
                    </th>
                    <th className="text-left py-3 px-4 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide">
                      Language
                    </th>
                    <th className="text-left py-3 px-4 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide">
                      Created
                    </th>
                    <th className="text-left py-3 px-4 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job, i) => (
                    <JobRow key={job.id} job={job} index={i + 1} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
