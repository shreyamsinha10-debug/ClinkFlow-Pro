"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FileUp, ShieldCheck, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabaseBrowser } from "@/lib/supabase/client";

type UploadedDoc = {
  name: string;
  created_at: string | null;
  signedUrl: string | null;
};

export default function PatientTools() {
  const supabase = useMemo(() => supabaseBrowser(), []);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [docs, setDocs] = useState<UploadedDoc[]>([]);

  async function loadDocs(uid: string) {
    const { data, error } = await supabase.storage.from("patient-documents").list(`${uid}`, {
      sortBy: { column: "created_at", order: "desc" },
      limit: 10,
    });
    if (error) {
      toast.error("Could not load documents");
      return;
    }

    const mapped = await Promise.all(
      (data ?? []).map(async (item) => {
        const path = `${uid}/${item.name}`;
        const { data: signed } = await supabase.storage.from("patient-documents").createSignedUrl(path, 60 * 10);
        return {
          name: item.name,
          created_at: item.created_at ?? null,
          signedUrl: signed?.signedUrl ?? null,
        };
      })
    );
    setDocs(mapped);
  }

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const uid = data.user?.id ?? null;
      setUserId(uid);
      if (uid) loadDocs(uid);
    });
  }, [supabase]);

  async function onUpload() {
    if (!selectedFile) {
      toast.info("Choose a file first.");
      return;
    }
    if (!userId) {
      toast.error("User session not found.");
      return;
    }

    setUploading(true);
    try {
      const fileName = `${Date.now()}-${selectedFile.name.replace(/\s+/g, "-")}`;
      const path = `${userId}/${fileName}`;
      const { error } = await supabase.storage.from("patient-documents").upload(path, selectedFile, {
        upsert: false,
      });
      if (error) throw error;
      toast.success("Document uploaded.");
      setSelectedFile(null);
      await loadDocs(userId);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-sky-100">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <UserCircle2 className="size-4 text-sky-700" />
            Account
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>Update personal details from your profile settings.</p>
          <p>Use secure login to access all patient records.</p>
          <Link href="/my-appointments/account" className="text-sky-700 underline">
            Open account settings
          </Link>
        </CardContent>
      </Card>

      <Card className="border-sky-100">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <FileUp className="size-4 text-sky-700" />
            Document Upload
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
            className="w-full rounded-md border border-sky-100 bg-white p-2 text-xs"
          />
          <p>{selectedFile ? `Selected: ${selectedFile.name}` : "Upload lab reports, prescriptions, or referral notes."}</p>
          <Button
            variant="outline"
            size="sm"
            className="bg-white"
            disabled={uploading}
            onClick={onUpload}
          >
            {uploading ? "Uploading..." : "Upload Document"}
          </Button>
          {docs.length > 0 && (
            <div className="rounded-md border border-sky-100 bg-slate-50 p-2">
              <p className="mb-1 text-xs font-medium text-slate-700">Recent documents</p>
              <ul className="space-y-1 text-xs">
                {docs.map((doc) => (
                  <li key={doc.name}>
                    {doc.signedUrl ? (
                      <a href={doc.signedUrl} target="_blank" rel="noreferrer" className="text-sky-700 underline">
                        {doc.name}
                      </a>
                    ) : (
                      <span>{doc.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-sky-100">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-4 text-sky-700" />
            Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>All appointment and tracker data is role-protected.</p>
          <p>Only authorized staff and your account can access records.</p>
        </CardContent>
      </Card>
    </div>
  );
}

