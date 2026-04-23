# GPT-5.2 프롬프트 향상 스킬

> GPT-5.2 최적화 프롬프트 패턴 적용

## 개요

이 스킬은 사용자가 GPT-5.2용 프롬프트 생성을 요청할 때 OpenAI의 공식 프롬프팅 가이드에 기반한 최적화 패턴을 자동으로 적용합니다.

## 트리거 조건

다음 상황에서 이 스킬을 활성화:

- 사용자가 "GPT-5.2용 프롬프트" 생성 요청
    
- 사용자가 "ChatGPT 프롬프트" 작성 요청 후 GPT-5.2 확인됨
    
- 사용자가 프롬프트에 "5.2" 또는 "GPT-5.2" 언급
    

## 필수 적용 패턴

### 1. 장황함 제어 (output_verbosity_spec)

모든 GPT-5.2 프롬프트에 포함:

XML

```
<output_verbosity_spec>
- 기본: 3-6문장 또는 글머리 5개 이하
- 예/아니오 질문: 2문장 이하
- 복잡한 작업: 개요 1문단 + 글머리 5개
- 긴 서술 문단 금지, 짧은 글머리 선호
- 사용자 요청 재진술 금지
</output_verbosity_spec>
```

### 2. 범위 제약 (design_and_scope_constraints)

코딩/디자인 작업 시 포함:

XML

```
<design_and_scope_constraints>
- 요청한 것만 정확히 구현
- 추가 기능, 디자인 장식 금지
- 기존 디자인 시스템 준수
- 모호하면 가장 단순한 해석 선택
</design_and_scope_constraints>
```

### 3. 불확실성 처리 (uncertainty_and_ambiguity)

정보 검색/분석 작업 시 포함:

XML

```
<uncertainty_and_ambiguity>
- 모호하면 명확화 질문 1-3개 또는 2-3개 해석 제시
- 불확실하면 정확한 수치 조작 금지
- "제공된 맥락에 따르면..." 표현 사용
</uncertainty_and_ambiguity>
```

### 4. 도구 사용 규칙 (tool_usage_rules)

에이전트/도구 기반 작업 시 포함:

XML

```
<tool_usage_rules>
- 내부 지식보다 도구 우선
- 독립적 읽기 작업은 병렬화
- 쓰기/업데이트 후 변경 사항 재진술
</tool_usage_rules>
```

### 5. 구조화된 추출 (extraction_spec)

데이터 추출 작업 시 포함:

XML

```
<extraction_spec>
- 스키마 정확히 따르기 (추가 필드 금지)
- 소스에 없으면 null (추측 금지)
- 반환 전 누락 필드 재스캔
</extraction_spec>
```

## 프롬프트 생성 워크플로우

1. **작업 유형 파악**: 코딩, 분석, 리서치, 추출 중 식별
    
2. **필수 패턴 선택**: 작업 유형에 맞는 XML 블록 선택
    
3. **reasoning_effort 설정**:
    
    - GPT-4o 마이그레이션: `none`
        
    - 복잡한 추론: `high`
        
4. **프롬프트 조립**: 시스템 프롬프트에 XML 블록 통합
    

## 출력 템플릿

XML

```
<system_prompt>
  <role>{{role}}</role>
  
  <core_instructions>
  {{instructions}}
  </core_instructions>

  <output_verbosity_spec>
    - Default: 3–6 sentences or ≤5 bullets for typical answers.
    - Avoid long narrative paragraphs.
  </output_verbosity_spec>

  {{optional_blocks}}
</system_prompt>
```

## 마이그레이션 가이드 (GPT-4 -> GPT-5.2)

1. **간결성**: GPT-5.2는 기본적으로 더 간결함. 길게 원하면 명시 필요.
    
2. **추론**: `reasoning_effort` 파라미터 활용 (프롬프트 내 지시보다 효과적).
    
3. **도구**: 병렬 호출 능력이 향상됨.
    

---

## Metadata

- **Version**: 1.0.0
    
- **Created**: 2025-12-25
    
- **Source**: OpenAI Cookbook (GPT-5.2 Guide)
    
- **Author**: Claude Code