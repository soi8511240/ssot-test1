import { useId, useMemo, useState, type FormEvent } from "react";
import { format } from "date-fns";

import {
  Badge,
  Button,
  Card,
  CardContent,
  DateRangePicker,
  EmptyState,
  TextField,
  Pagination,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type DateRange,
} from "@/components/ui";

type PlanStatus = "draft" | "done" | "applied";
type StatusFilter = PlanStatus | "all";

type Customer = {
  id: number;
  name: string;
  birth: string; // YYYY-MM-DD
  gender: "남" | "여";
  phone: string;
  product: string;
  monthlyPremium: number;
  planDate: string; // YYYY-MM-DD
  status: PlanStatus;
};

type SearchFilter = {
  name: string;
  phone: string;
  status: StatusFilter;
  period: DateRange | null;
};

const PAGE_SIZE = 10;

const STATUS_META: Record<
  PlanStatus,
  { label: string; tone: "neutral" | "brand" | "success" }
> = {
  draft: { label: "작성중", tone: "neutral" },
  done: { label: "설계완료", tone: "brand" },
  applied: { label: "청약완료", tone: "success" },
};

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "draft", label: STATUS_META.draft.label },
  { value: "done", label: STATUS_META.done.label },
  { value: "applied", label: STATUS_META.applied.label },
];

const TABLE_COLUMNS = [
  "No",
  "고객명",
  "생년월일/성별",
  "연락처",
  "상품명",
  "월 보험료",
  "설계일",
  "상태",
  "관리",
];

const INITIAL_FILTER: SearchFilter = {
  name: "",
  phone: "",
  status: "all",
  period: null,
};

/** 퍼블리싱용 목업 데이터 (실제 API 연동 없음) */
const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: "김민준", birth: "1985-03-12", gender: "남", phone: "010-1234-5678", product: "무배당 건강보험", monthlyPremium: 58300, planDate: "2026-11-30", status: "draft" },
  { id: 2, name: "이서연", birth: "1992-07-25", gender: "여", phone: "010-2345-6789", product: "무배당 실손의료보험", monthlyPremium: 21400, planDate: "2026-11-29", status: "done" },
  { id: 3, name: "박지훈", birth: "1978-11-02", gender: "남", phone: "010-3456-7890", product: "무배당 종신보험", monthlyPremium: 132000, planDate: "2026-11-28", status: "applied" },
  { id: 4, name: "최수아", birth: "1999-01-17", gender: "여", phone: "010-4567-8901", product: "무배당 암보험", monthlyPremium: 34900, planDate: "2026-11-27", status: "done" },
  { id: 5, name: "정예준", birth: "1988-05-30", gender: "남", phone: "010-5678-9012", product: "무배당 운전자보험", monthlyPremium: 12800, planDate: "2026-11-26", status: "draft" },
  { id: 6, name: "강하은", birth: "1995-09-08", gender: "여", phone: "010-6789-0123", product: "무배당 건강보험", monthlyPremium: 47600, planDate: "2026-11-25", status: "applied" },
  { id: 7, name: "조도윤", birth: "1970-12-21", gender: "남", phone: "010-7890-1234", product: "무배당 치매간병보험", monthlyPremium: 89200, planDate: "2026-11-24", status: "done" },
  { id: 8, name: "윤지우", birth: "2001-04-04", gender: "여", phone: "010-8901-2345", product: "무배당 실손의료보험", monthlyPremium: 18700, planDate: "2026-11-22", status: "draft" },
  { id: 9, name: "장시우", birth: "1983-06-15", gender: "남", phone: "010-9012-3456", product: "무배당 암보험", monthlyPremium: 41300, planDate: "2026-11-21", status: "applied" },
  { id: 10, name: "임하윤", birth: "1990-10-29", gender: "여", phone: "010-1122-3344", product: "무배당 어린이보험", monthlyPremium: 36500, planDate: "2026-11-20", status: "done" },
  { id: 11, name: "한주원", birth: "1975-02-09", gender: "남", phone: "010-2233-4455", product: "무배당 종신보험", monthlyPremium: 154000, planDate: "2026-11-19", status: "draft" },
  { id: 12, name: "오채원", birth: "1997-08-13", gender: "여", phone: "010-3344-5566", product: "무배당 건강보험", monthlyPremium: 52100, planDate: "2026-11-18", status: "done" },
  { id: 13, name: "서준서", birth: "1986-12-01", gender: "남", phone: "010-4455-6677", product: "무배당 운전자보험", monthlyPremium: 15200, planDate: "2026-11-15", status: "applied" },
  { id: 14, name: "신지아", birth: "1993-03-27", gender: "여", phone: "010-5566-7788", product: "무배당 실손의료보험", monthlyPremium: 23800, planDate: "2026-11-14", status: "draft" },
  { id: 15, name: "권현우", birth: "1981-07-07", gender: "남", phone: "010-6677-8899", product: "무배당 암보험", monthlyPremium: 44700, planDate: "2026-11-12", status: "done" },
  { id: 16, name: "황수빈", birth: "2000-11-19", gender: "여", phone: "010-7788-9900", product: "무배당 건강보험", monthlyPremium: 39400, planDate: "2026-11-10", status: "applied" },
  { id: 17, name: "안건우", birth: "1972-05-23", gender: "남", phone: "010-8899-0011", product: "무배당 치매간병보험", monthlyPremium: 97800, planDate: "2026-11-07", status: "draft" },
  { id: 18, name: "송다은", birth: "1989-09-14", gender: "여", phone: "010-9900-1122", product: "무배당 어린이보험", monthlyPremium: 31200, planDate: "2026-11-05", status: "done" },
  { id: 19, name: "류우진", birth: "1994-01-31", gender: "남", phone: "010-1357-2468", product: "무배당 실손의료보험", monthlyPremium: 19900, planDate: "2026-11-03", status: "applied" },
  { id: 20, name: "전소율", birth: "1987-04-18", gender: "여", phone: "010-2468-1357", product: "무배당 종신보험", monthlyPremium: 118000, planDate: "2026-10-31", status: "done" },
  { id: 21, name: "홍민재", birth: "1979-08-26", gender: "남", phone: "010-1470-2581", product: "무배당 건강보험", monthlyPremium: 61500, planDate: "2026-10-28", status: "draft" },
  { id: 22, name: "고윤서", birth: "1998-06-02", gender: "여", phone: "010-3692-5814", product: "무배당 암보험", monthlyPremium: 37800, planDate: "2026-10-24", status: "applied" },
  { id: 23, name: "문태윤", birth: "1984-10-10", gender: "남", phone: "010-7531-8642", product: "무배당 운전자보험", monthlyPremium: 13600, planDate: "2026-10-20", status: "done" },
];

const toDisplayDate = (value: string) => value.replaceAll("-", ".");
const toDigits = (value: string) => value.replace(/\D/g, "");
const toWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;

function filterCustomers(list: Customer[], filter: SearchFilter) {
  const name = filter.name.trim();
  const phone = toDigits(filter.phone);
  const from = filter.period?.from ? format(filter.period.from, "yyyy-MM-dd") : null;
  const to = filter.period?.to ? format(filter.period.to, "yyyy-MM-dd") : from;

  return list.filter((customer) => {
    if (name && !customer.name.includes(name)) return false;
    if (phone && !toDigits(customer.phone).includes(phone)) return false;
    if (filter.status !== "all" && customer.status !== filter.status) return false;
    if (from && customer.planDate < from) return false;
    if (to && customer.planDate > to) return false;
    return true;
  });
}

function CustomerList() {
  const nameId = useId();
  const phoneId = useId();
  const statusId = useId();
  const periodLabelId = useId();
  const periodId = useId();
  const resultTitleId = useId();

  const [draft, setDraft] = useState<SearchFilter>(INITIAL_FILTER);
  const [applied, setApplied] = useState<SearchFilter>(INITIAL_FILTER);
  const [page, setPage] = useState(1);

  const results = useMemo(() => filterCustomers(MOCK_CUSTOMERS, applied), [applied]);
  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const pageRows = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSubmitSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApplied(draft);
    setPage(1);
  };

  const handleClickReset = () => {
    setDraft(INITIAL_FILTER);
    setApplied(INITIAL_FILTER);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-text-primary">설계 고객 목록</h1>
        <Button type="button" variant="outline" size="md">
          신규 설계
        </Button>
      </div>

      <Card>
        <CardContent>
          <form
            aria-label="설계 고객 검색"
            className="flex flex-col gap-4"
            onSubmit={handleSubmitSearch}
          >
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-2">
                <label htmlFor={nameId} className="text-sm font-medium text-text-primary">
                  고객명
                </label>
                <TextField
                  id={nameId}
                  value={draft.name}
                  placeholder="고객명 입력"
                  autoComplete="off"
                  resetEnabled
                  resetLabel="고객명 지우기"
                  onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={phoneId} className="text-sm font-medium text-text-primary">
                  연락처
                </label>
                <TextField
                  id={phoneId}
                  value={draft.phone}
                  placeholder="숫자만 입력"
                  inputMode="tel"
                  autoComplete="off"
                  resetEnabled
                  resetLabel="연락처 지우기"
                  onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={statusId} className="text-sm font-medium text-text-primary">
                  설계 상태
                </label>
                <Select
                  value={draft.status}
                  onValueChange={(next) =>
                    setDraft((prev) => ({ ...prev, status: next as StatusFilter }))
                  }
                >
                  <SelectTrigger id={statusId}>
                    <SelectValue placeholder="선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <span id={periodLabelId} className="text-sm font-medium text-text-primary">
                  설계일
                </span>
                <DateRangePicker
                  id={periodId}
                  aria-labelledby={`${periodLabelId} ${periodId}`}
                  value={draft.period}
                  placeholder="기간 선택"
                  onValueChange={(next) =>
                    setDraft((prev) => ({ ...prev, period: next ?? null }))
                  }
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <Button type="button" variant="outline" size="md" onClick={handleClickReset}>
                초기화
              </Button>
              <Button type="submit" size="md">
                조회
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <section aria-labelledby={resultTitleId} className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={resultTitleId} className="text-lg font-bold text-text-primary">
            조회 결과
          </h2>
          <p className="text-sm text-text-primary" role="status">
            총 <strong>{results.length}</strong>건
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table orientation="vertical" aria-label="설계 고객 목록" className="whitespace-nowrap">
            <TableHeader>
              <TableRow>
                {TABLE_COLUMNS.map((column) => (
                  <TableHead key={column} scope="col">
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.length > 0 ? (
                pageRows.map((customer, index) => {
                  const status = STATUS_META[customer.status];
                  return (
                    <TableRow key={customer.id}>
                      <TableCell>{results.length - ((page - 1) * PAGE_SIZE + index)}</TableCell>
                      <TableCell>{customer.name}</TableCell>
                      <TableCell>
                        {toDisplayDate(customer.birth)} / {customer.gender}
                      </TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell className="min-w-28 whitespace-normal break-keep">{customer.product}</TableCell>
                      <TableCell className="text-right">{toWon(customer.monthlyPremium)}</TableCell>
                      <TableCell>{toDisplayDate(customer.planDate)}</TableCell>
                      <TableCell>
                        <Badge tone={status.tone} shape="square">
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          aria-label={`${customer.name} 설계 상세`}
                        >
                          상세
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={TABLE_COLUMNS.length}>
                    <EmptyState
                      title="조회된 고객이 없습니다."
                      description="검색 조건을 바꿔 다시 조회해 주세요."
                    >
                      <Button type="button" variant="outline" size="sm" onClick={handleClickReset}>
                        조건 초기화
                      </Button>
                    </EmptyState>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {totalPages > 0 && (
          <Pagination total={totalPages} current={page} onPageChange={setPage} />
        )}
      </section>
    </div>
  );
}

export default CustomerList;
