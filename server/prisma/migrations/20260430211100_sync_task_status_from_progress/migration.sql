UPDATE "Task"
SET "status" = CASE
    WHEN "progress" >= 100 THEN 'DONE'
    WHEN "progress" <= 0 THEN 'TODO'
    ELSE 'IN_PROGRESS'
END
WHERE "status" != 'BLOCKED';
