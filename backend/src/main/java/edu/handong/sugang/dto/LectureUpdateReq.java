package edu.handong.sugang.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record LectureUpdateReq(
        @NotNull @Min(1) Integer maxCount,
        @NotEmpty List<@Valid TimeDto> times
) {
}
