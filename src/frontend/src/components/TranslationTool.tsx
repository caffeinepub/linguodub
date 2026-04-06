import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loadConfig } from "@/config";
import { useActor } from "@/hooks/useActor";
import { useCreateTranslationJob, useGetJob } from "@/hooks/useQueries";
import { StorageClient } from "@/utils/StorageClient";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileVideo,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

export const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "zh", label: "Chinese (Mandarin)", flag: "🇨🇳" },
  { code: "pt", label: "Portuguese", flag: "🇧🇷" },
  { code: "it", label: "Italian", flag: "🇮🇹" },
  { code: "ko", label: "Korean", flag: "🇰🇷" },
  { code: "ru", label: "Russian", flag: "🇷🇺" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "tr", label: "Turkish", flag: "🇹🇷" },
  { code: "nl", label: "Dutch", flag: "🇳🇱" },
  { code: "pl", label: "Polish", flag: "🇵🇱" },
  { code: "sv", label: "Swedish", flag: "🇸🇪" },
  { code: "no", label: "Norwegian", flag: "🇳🇴" },
  { code: "da", label: "Danish", flag: "🇩🇰" },
  { code: "fi", label: "Finnish", flag: "🇫🇮" },
  { code: "el", label: "Greek", flag: "🇬🇷" },
  { code: "uk", label: "Ukrainian", flag: "🇺🇦" },
  { code: "cs", label: "Czech", flag: "🇨🇿" },
  { code: "ro", label: "Romanian", flag: "🇷🇴" },
  { code: "hu", label: "Hungarian", flag: "🇭🇺" },
  { code: "id", label: "Indonesian", flag: "🇮🇩" },
  { code: "vi", label: "Vietnamese", flag: "🇻🇳" },
  { code: "th", label: "Thai", flag: "🇹🇭" },
  { code: "fil", label: "Filipino", flag: "🇵🇭" },
  { code: "ms", label: "Malay", flag: "🇲🇾" },
  { code: "sw", label: "Swahili", flag: "🇳🇬" },
  { code: "he", label: "Hebrew", flag: "🇮🇱" },
  { code: "ur", label: "Urdu", flag: "🇵🇰" },
  { code: "bn", label: "Bengali", flag: "🇧🇩" },
  { code: "fr-ca", label: "French Canadian", flag: "🇨🇦" },
];

const OUTPUT_FORMATS = [
  { value: "dubbed", label: "Dubbed Video" },
  { value: "audio", label: "Audio Only" },
  { value: "subtitles", label: "Subtitles" },
];

const STEP_LABELS = [
  { icon: "📤", label: "Upload" },
  { icon: "🌍", label: "Language" },
  { icon: "⚙️", label: "Process" },
  { icon: "📥", label: "Download" },
];

type UploadStateIdle = { type: "idle" };
type UploadStateUploading = { type: "uploading"; progress: number; file: File };
type UploadStateUploaded = { type: "uploaded"; blobId: string; file: File };
type UploadStateTranslating = {
  type: "translating";
  jobId: string;
  file: File;
  blobId: string;
};
type UploadStateDone = {
  type: "done";
  jobId: string;
  file: File;
  blobId: string;
  resultBlobId?: string;
};
type UploadStateError = { type: "error"; message: string; file?: File };

type UploadState =
  | UploadStateIdle
  | UploadStateUploading
  | UploadStateUploaded
  | UploadStateTranslating
  | UploadStateDone
  | UploadStateError;

function getFileName(state: UploadState): string {
  if (
    state.type === "uploading" ||
    state.type === "uploaded" ||
    state.type === "translating" ||
    state.type === "done"
  ) {
    return state.file.name;
  }
  if (state.type === "error" && state.file) {
    return state.file.name;
  }
  return "Video file";
}

function getFileSize(state: UploadState): string {
  if (
    state.type === "uploading" ||
    state.type === "uploaded" ||
    state.type === "translating" ||
    state.type === "done"
  ) {
    const bytes = state.file.size;
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (state.type === "error" && state.file) {
    const bytes = state.file.size;
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return "";
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    pending: {
      label: "Pending",
      className: "bg-yellow-100 text-yellow-800 border-yellow-200",
    },
    processing: {
      label: "Processing",
      className: "bg-blue-100 text-blue-800 border-blue-200",
    },
    completed: {
      label: "Completed",
      className: "bg-green-100 text-green-800 border-green-200",
    },
    failed: {
      label: "Failed",
      className: "bg-red-100 text-red-800 border-red-200",
    },
  };
  const item = map[status] ?? {
    label: status,
    className: "bg-gray-100 text-gray-800",
  };
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium ${item.className}`}
    >
      {item.label}
    </Badge>
  );
}

function JobPoller({
  jobId,
  onComplete,
}: { jobId: string; onComplete: (jobId: string) => void }) {
  const { data: job } = useGetJob(jobId);

  if (job?.status === "completed" && onComplete) {
    setTimeout(() => onComplete(jobId), 0);
  }

  return null;
}

export function TranslationTool() {
  const [uploadState, setUploadState] = useState<UploadState>({ type: "idle" });
  const [targetLanguage, setTargetLanguage] = useState("");
  const [outputFormat, setOutputFormat] = useState("dubbed");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { actor } = useActor();
  const createJob = useCreateTranslationJob();

  const uploadFile = useCallback(async (file: File) => {
    if (
      !file.type.startsWith("video/") &&
      !file.name.match(/\.(mp4|mov|webm|avi)$/i)
    ) {
      toast.error("Please upload a video file (MP4, MOV, WebM, AVI)");
      return;
    }

    setUploadState({ type: "uploading", progress: 0, file });

    try {
      const config = await loadConfig();
      const { HttpAgent } = await import("@icp-sdk/core/agent");
      const agent = new HttpAgent({ host: config.backend_host });
      if (config.backend_host?.includes("localhost")) {
        await agent.fetchRootKey().catch(() => {});
      }

      const storageClient = new StorageClient(
        config.bucket_name,
        config.storage_gateway_url,
        config.backend_canister_id,
        config.project_id,
        agent,
      );

      const bytes = await file.arrayBuffer();
      const uint8 = new Uint8Array(bytes);

      const { hash: blobId } = await storageClient.putFile(uint8, (pct) => {
        setUploadState((prev) =>
          prev.type === "uploading" ? { ...prev, progress: pct } : prev,
        );
      });

      setUploadState({ type: "uploaded", blobId, file });
      toast.success("Video uploaded successfully!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      setUploadState({ type: "error", message, file });
      toast.error(`Upload failed: ${message}`);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const handleTranslate = async () => {
    if (uploadState.type !== "uploaded" || !targetLanguage) return;

    const { file, blobId } = uploadState;
    setUploadState({ type: "translating", jobId: "", file, blobId });

    try {
      const jobId = await createJob.mutateAsync({
        sourceBlobId: blobId,
        targetLanguage,
      });
      setUploadState({ type: "translating", jobId, file, blobId });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create job";
      setUploadState({ type: "error", message, file });
      toast.error(`Translation failed: ${message}`);
    }
  };

  const handleJobComplete = useCallback(
    async (jobId: string) => {
      if (uploadState.type !== "translating" || uploadState.jobId !== jobId)
        return;

      const currentFile = uploadState.file;
      const currentBlobId = uploadState.blobId;
      let resultBlobId: string | undefined;

      try {
        if (actor) {
          const job = await actor.getJob(jobId);
          resultBlobId = job.resultBlobId ?? undefined;
        }
      } catch {
        // If fetching job details fails, proceed without resultBlobId
      }

      setUploadState({
        type: "done",
        jobId,
        file: currentFile,
        blobId: currentBlobId,
        resultBlobId,
      });
      toast.success("Translation complete!");
    },
    [uploadState, actor],
  );

  const handleDownload = async () => {
    if (uploadState.type !== "done") return;
    const { file, resultBlobId, blobId } = uploadState;
    try {
      const config = await loadConfig();
      const { HttpAgent } = await import("@icp-sdk/core/agent");
      const agent = new HttpAgent({ host: config.backend_host });
      if (config.backend_host?.includes("localhost")) {
        await agent.fetchRootKey().catch(() => {});
      }
      const storageClient = new StorageClient(
        config.bucket_name,
        config.storage_gateway_url,
        config.backend_canister_id,
        config.project_id,
        agent,
      );
      const hashToDownload = resultBlobId || blobId;
      const downloadUrl = await storageClient.getDirectURL(hashToDownload);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Download failed";
      toast.error(`Download failed: ${message}`);
    }
  };

  const handleReset = () => {
    setUploadState({ type: "idle" });
    setTargetLanguage("");
    setOutputFormat("dubbed");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isTranslating = uploadState.type === "translating";
  const isDone = uploadState.type === "done";
  const canTranslate =
    uploadState.type === "uploaded" && !!targetLanguage && !isTranslating;
  const hasFileInfo = uploadState.type !== "idle";

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden">
      {/* Poller */}
      {uploadState.type === "translating" && uploadState.jobId && (
        <JobPoller jobId={uploadState.jobId} onComplete={handleJobComplete} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
        {/* Left: Upload */}
        <div className="p-6">
          <h3 className="text-[15px] font-semibold text-[#111827] mb-4">
            Upload Video
          </h3>

          {/* Drop zone */}
          <AnimatePresence mode="wait">
            {uploadState.type === "idle" ? (
              <motion.div
                key="dropzone"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? "border-[#2563EB] bg-blue-50"
                    : "border-[#D1D5DB] bg-[#F9FAFB] hover:border-[#2563EB] hover:bg-blue-50"
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                data-ocid="upload.dropzone"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm,video/x-msvideo,.mp4,.mov,.webm,.avi"
                  className="hidden"
                  onChange={handleFileChange}
                  data-ocid="upload.button"
                />
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#374151]">
                      Drag & drop your video here
                    </p>
                    <p className="text-[12px] text-[#9CA3AF] mt-1">
                      MP4, MOV, WebM, AVI
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    className="rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 pointer-events-none"
                    tabIndex={-1}
                  >
                    Select File
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="file-info"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="border border-[#E5E7EB] rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EAF2FF] flex items-center justify-center shrink-0">
                    <FileVideo className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#111827] truncate">
                      {hasFileInfo ? getFileName(uploadState) : "Video file"}
                    </p>
                    <p className="text-[12px] text-[#9CA3AF]">
                      {hasFileInfo ? getFileSize(uploadState) : ""}
                    </p>

                    {uploadState.type === "uploading" && (
                      <div className="mt-2">
                        <Progress
                          value={uploadState.progress}
                          className="h-1.5 bg-[#EAF2FF]"
                        />
                        <p className="text-[11px] text-[#6B7280] mt-1">
                          Uploading... {uploadState.progress}%
                        </p>
                      </div>
                    )}

                    {uploadState.type === "uploaded" && (
                      <p className="text-[12px] text-green-600 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Ready to translate
                      </p>
                    )}

                    {uploadState.type === "translating" && (
                      <p className="text-[12px] text-[#2563EB] mt-1 flex items-center gap-1">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Translating...
                      </p>
                    )}

                    {uploadState.type === "done" && (
                      <p className="text-[12px] text-green-600 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Translation complete!
                      </p>
                    )}

                    {uploadState.type === "error" && (
                      <p className="text-[12px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {uploadState.message}
                      </p>
                    )}
                  </div>

                  {!isTranslating && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                      aria-label="Remove file"
                      data-ocid="upload.delete_button"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Steps row */}
          <div className="mt-5 grid grid-cols-4 gap-1">
            {STEP_LABELS.map((step) => (
              <div
                key={step.label}
                className="flex flex-col items-center gap-1 text-center"
              >
                <span className="text-lg">{step.icon}</span>
                <span className="text-[10px] font-medium text-[#9CA3AF]">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Configure */}
        <div className="p-6">
          <h3 className="text-[15px] font-semibold text-[#111827] mb-4">
            Configure Translation
          </h3>

          <div className="space-y-4">
            {/* Target Language */}
            <div className="space-y-1.5">
              <p className="text-[13px] font-medium text-[#374151]">
                Target Language
              </p>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger
                  className="w-full border-[#E5E7EB] text-[14px] rounded-xl h-11"
                  data-ocid="tool.select"
                >
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent className="max-h-72">
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Output Format */}
            <div className="space-y-1.5">
              <p className="text-[13px] font-medium text-[#374151]">
                Output Format
              </p>
              <div className="flex gap-2">
                {OUTPUT_FORMATS.map((fmt) => (
                  <button
                    type="button"
                    key={fmt.value}
                    onClick={() => setOutputFormat(fmt.value)}
                    className={`flex-1 py-2 px-3 text-[12px] font-medium rounded-xl border transition-all ${
                      outputFormat === fmt.value
                        ? "bg-[#2563EB] text-white border-[#2563EB]"
                        : "bg-white text-[#374151] border-[#E5E7EB] hover:border-[#2563EB]"
                    }`}
                    data-ocid="tool.toggle"
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Processing state */}
            <AnimatePresence>
              {isTranslating && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-[#EAF2FF] rounded-xl p-4 flex items-center gap-3"
                  data-ocid="tool.loading_state"
                >
                  <Loader2 className="w-5 h-5 text-[#2563EB] animate-spin shrink-0" />
                  <div>
                    <p className="text-[13px] font-semibold text-[#1E40AF]">
                      Processing your video...
                    </p>
                    <p className="text-[12px] text-[#3B82F6] mt-0.5">
                      AI is translating audio to{" "}
                      {LANGUAGES.find((l) => l.code === targetLanguage)?.label}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Done state */}
            <AnimatePresence>
              {isDone && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 rounded-xl p-4 flex items-center gap-3"
                  data-ocid="tool.success_state"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                  <div>
                    <p className="text-[13px] font-semibold text-green-800">
                      Translation Ready!
                    </p>
                    <p className="text-[12px] text-green-600 mt-0.5">
                      Your video has been translated successfully.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CTA Button */}
            {isDone ? (
              <div className="space-y-2">
                <Button
                  className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-11 rounded-xl font-semibold"
                  onClick={handleDownload}
                  data-ocid="tool.primary_button"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Translated Video
                </Button>
                <Button
                  variant="outline"
                  className="w-full h-10 rounded-xl border-[#E5E7EB] text-[#374151]"
                  onClick={handleReset}
                  data-ocid="tool.secondary_button"
                >
                  Translate Another Video
                </Button>
              </div>
            ) : (
              <Button
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-11 rounded-xl font-semibold disabled:opacity-40"
                disabled={!canTranslate}
                onClick={handleTranslate}
                data-ocid="tool.submit_button"
              >
                {isTranslating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Translating...
                  </>
                ) : (
                  "Translate Now"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export type { UploadState };
